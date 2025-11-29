
import { createClient } from '@/utils/supabase/server'
import GeneralAssignmentForm from '@/components/GeneralAssignmentForm'

export default async function NewAssignmentPage() {
    const supabase = await createClient()

    // Fetch active employees
    const { data: employees } = await supabase
        .from('employees')
        .select('id, first_name, last_name, position')
        .is('termination_date', null)
        .order('first_name', { ascending: true })

    // Fetch available accounts (active and not currently assigned)
    const { data: allAccounts } = await supabase
        .from('accounts')
        .select(`
      id,
      username,
      description,
      platforms (
        name
      )
    `)
        .eq('is_active', true)

    const { data: activeAssignments } = await supabase
        .from('assignments')
        .select('account_id')
        .is('unassigned_at', null)

    const assignedAccountIds = new Set(activeAssignments?.map(a => a.account_id))

    const availableAccounts = allAccounts?.filter(a => !assignedAccountIds.has(a.id)) || []

    return (
        <div className="min-h-screen bg-gray-50 p-8 font-sans dark:bg-zinc-900">
            <div className="mx-auto max-w-2xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Nueva Asignación</h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Asigna una cuenta disponible a un empleado.
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <GeneralAssignmentForm
                        employees={employees || []}
                        availableAccounts={availableAccounts}
                    />
                </div>
            </div>
        </div>
    )
}
