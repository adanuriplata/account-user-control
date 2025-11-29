-- ============================================
-- USER ACCOUNT MANAGEMENT SYSTEM
-- Supabase Schema
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLE: employees
-- ============================================
CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    position VARCHAR(100) NOT NULL,
    is_intern BOOLEAN DEFAULT false,
    hire_date DATE NOT NULL DEFAULT CURRENT_DATE,
    termination_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX idx_employees_active ON employees(termination_date) WHERE termination_date IS NULL;
CREATE INDEX idx_employees_position ON employees(position);

-- ============================================
-- TABLE: platforms
-- ============================================
CREATE TABLE platforms (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(50) NOT NULL UNIQUE,
    login_url VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- TABLE: accounts
-- ============================================
CREATE TABLE accounts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    platform_id UUID NOT NULL REFERENCES platforms(id) ON DELETE RESTRICT,
    username VARCHAR(255) NOT NULL,
    password TEXT NOT NULL, -- Consider encrypting this
    description VARCHAR(255),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(platform_id, username)
);

-- Indexes for performance
CREATE INDEX idx_accounts_platform ON accounts(platform_id);
CREATE INDEX idx_accounts_active ON accounts(is_active) WHERE is_active = true;

-- ============================================
-- TABLE: assignments
-- ============================================
CREATE TABLE assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    assigned_at DATE NOT NULL DEFAULT CURRENT_DATE,
    unassigned_at DATE,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    -- Constraint: Can't unassign before assigning
    CONSTRAINT check_assignment_dates CHECK (unassigned_at IS NULL OR unassigned_at >= assigned_at)
);

-- Indexes for common queries
CREATE INDEX idx_assignments_account ON assignments(account_id);
CREATE INDEX idx_assignments_employee ON assignments(employee_id);
CREATE INDEX idx_assignments_active ON assignments(unassigned_at) WHERE unassigned_at IS NULL;

-- ============================================
-- TRIGGERS: Auto-update updated_at
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_employees_updated_at BEFORE UPDATE ON employees
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_platforms_updated_at BEFORE UPDATE ON platforms
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_accounts_updated_at BEFORE UPDATE ON accounts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_assignments_updated_at BEFORE UPDATE ON assignments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- SAMPLE DATA
-- ============================================

-- Insert platforms
INSERT INTO platforms (name, login_url) VALUES
    ('Gmail', 'https://mail.google.com'),
    ('Slack', 'https://slack.com'),
    ('Asana', 'https://app.asana.com'),
    ('Webmail', NULL);

-- Insert employees
INSERT INTO employees (first_name, last_name, position, is_intern, hire_date) VALUES
    ('Luis', 'García', 'Diseñador', false, '2020-01-10'),
    ('María', 'López', 'Practicante Marketing', true, '2024-01-15'),
    ('Ana', 'Martínez', 'Practicante Marketing', true, '2024-07-01');

-- Update María's termination date
UPDATE employees 
SET termination_date = '2024-06-30' 
WHERE first_name = 'María' AND last_name = 'López';

-- Insert accounts
INSERT INTO accounts (platform_id, username, password, description) 
SELECT 
    p.id,
    'marketing@empresa.com',
    'temp_password_123', -- IMPORTANTE: Encriptar en producción
    'Cuenta principal de marketing'
FROM platforms p WHERE p.name = 'Gmail';

INSERT INTO accounts (platform_id, username, password, description) 
SELECT 
    p.id,
    'marketing',
    'temp_password_456',
    'Slack del equipo de marketing'
FROM platforms p WHERE p.name = 'Slack';

INSERT INTO accounts (platform_id, username, password, description) 
SELECT 
    p.id,
    'diseno@empresa.com',
    'temp_password_789',
    'Cuenta principal de diseño'
FROM platforms p WHERE p.name = 'Gmail';

-- Insert assignments
-- María's assignments (Jan-Jun 2024)
INSERT INTO assignments (account_id, employee_id, assigned_at, unassigned_at)
SELECT 
    a.id,
    e.id,
    '2024-01-15',
    '2024-06-30'
FROM accounts a
CROSS JOIN employees e
WHERE a.username IN ('marketing@empresa.com', 'marketing')
AND e.first_name = 'María';

-- Ana's assignments (Jul 2024 - present)
INSERT INTO assignments (account_id, employee_id, assigned_at, unassigned_at)
SELECT 
    a.id,
    e.id,
    '2024-07-01',
    NULL
FROM accounts a
CROSS JOIN employees e
WHERE a.username IN ('marketing@empresa.com', 'marketing')
AND e.first_name = 'Ana';

-- Luis's assignments (since 2020)
INSERT INTO assignments (account_id, employee_id, assigned_at, unassigned_at)
SELECT 
    a.id,
    e.id,
    '2020-01-10',
    NULL
FROM accounts a
CROSS JOIN employees e
WHERE a.username = 'diseno@empresa.com'
AND e.first_name = 'Luis';

-- ============================================
-- TABLE: audit_logs
-- ============================================
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
    accessed_by UUID, -- Reference to Supabase auth.users if using Supabase Auth
    accessed_by_name VARCHAR(255), -- Fallback if not using auth
    action_type VARCHAR(50) NOT NULL, -- 'view_password', 'update_password', 'view_account', 'assign', 'unassign'
    ip_address INET,
    user_agent TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for audit queries
CREATE INDEX idx_audit_logs_account ON audit_logs(account_id);
CREATE INDEX idx_audit_logs_accessed_by ON audit_logs(accessed_by);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at DESC);
CREATE INDEX idx_audit_logs_action_type ON audit_logs(action_type);

-- ============================================
-- FUNCTION: Log password access (CORREGIDA)
-- ============================================
CREATE OR REPLACE FUNCTION log_password_access(
    p_account_id UUID,
    p_accessed_by_name VARCHAR DEFAULT NULL,
    p_action_type VARCHAR DEFAULT 'view_password',
    p_notes TEXT DEFAULT NULL
)
RETURNS UUID AS $$
DECLARE
    v_log_id UUID;
BEGIN
    INSERT INTO audit_logs (
        account_id,
        accessed_by,
        accessed_by_name,
        action_type,
        ip_address,
        notes
    ) VALUES (
        p_account_id,
        auth.uid(), -- Current Supabase user (NULL if not using auth)
        COALESCE(p_accessed_by_name, auth.email()),
        p_action_type,
        inet_client_addr(), -- Client IP address
        p_notes
    ) RETURNING id INTO v_log_id;
    
    RETURN v_log_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER; -- <-- CORRECCIÓN: Se utiliza el delimitador de dólar doble ($$)

-- ============================================
-- USEFUL VIEWS
-- ============================================

-- View: Current assignments (active employees with active accounts)
CREATE VIEW current_assignments AS
SELECT 
    e.first_name || ' ' || e.last_name AS employee_name,
    e.position,
    p.name AS platform,
    a.username,
    a.description AS account_description,
    asn.assigned_at
FROM assignments asn
JOIN employees e ON asn.employee_id = e.id
JOIN accounts a ON asn.account_id = a.id
JOIN platforms p ON a.platform_id = p.id
WHERE asn.unassigned_at IS NULL
  AND e.termination_date IS NULL
  AND a.is_active = true
ORDER BY e.last_name, e.first_name, p.name;

-- View: Account history
CREATE VIEW account_history AS
SELECT 
    a.username,
    p.name AS platform,
    e.first_name || ' ' || e.last_name AS employee_name,
    asn.assigned_at,
    asn.unassigned_at,
    CASE 
        WHEN asn.unassigned_at IS NULL THEN 'Active'
        ELSE 'Inactive'
    END AS status
FROM assignments asn
JOIN accounts a ON asn.account_id = a.id
JOIN platforms p ON a.platform_id = p.id
JOIN employees e ON asn.employee_id = e.id
ORDER BY a.username, asn.assigned_at DESC;

-- ============================================
-- ENABLE ROW LEVEL SECURITY (Optional)
-- ============================================
-- Uncomment if you want to enable RLS

-- ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE platforms ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;

-- Example policy (adjust based on your auth setup):
-- CREATE POLICY "Allow authenticated users to read employees"
--     ON employees FOR SELECT
--     TO authenticated
--     USING (true);

COMMENT ON TABLE employees IS 'Stores information about all employees and interns';
COMMENT ON TABLE platforms IS 'Catalog of platforms/services used by the company';
COMMENT ON TABLE accounts IS 'Shared accounts for different platforms';
COMMENT ON TABLE assignments IS 'History of account assignments to employees';
COMMENT ON COLUMN accounts.password IS 'WARNING: Should be encrypted in production';
COMMENT ON VIEW current_assignments IS 'Shows all active assignments for active employees';
COMMENT ON VIEW account_history IS 'Complete history of who used which account and when';
