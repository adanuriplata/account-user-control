
import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import AssignmentForm from '@/components/AssignmentForm'
import { unassignAccount } from '@/app/actions/assignments'

export default async function EmployeeDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const supabase = await createClient()

    // Fetch employee details
    const { data: employee, error: employeeError } = await supabase
        .from('employees')
        .select('*')
        .eq('id', id)
        .single()

    if (employeeError || !employee) {
        notFound()
    }

    // Fetch assignments
    const { data: assignments, error: assignmentsError } = await supabase
        .from('assignments')
        .select(`
      *,
      accounts (
        id,
        username,
        description,
        platforms (
          name,
          login_url
        )
      )
    `)
        .eq('employee_id', id)
        .order('assigned_at', { ascending: false })

    const currentAssignments = assignments?.filter(a => !a.unassigned_at) || []
    const historyAssignments = assignments?.filter(a => a.unassigned_at) || []

    // Fetch available accounts (active and not currently assigned)
    // This is a bit complex in one query, so we might need two steps or a complex join.
    // Step 1: Get all active accounts
    // Step 2: Get all currently assigned account IDs
    // Step 3: Filter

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
            <div className="mx-auto max-w-6xl">
                <div className="mb-8">
                    <Link href="/employees" className="text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
                        ← Volver a Empleados
                    </Link>
                    <div className="mt-4 flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                                {employee.first_name} {employee.last_name}
                            </h1>
                            <p className="mt-1 text-gray-500 dark:text-gray-400">{employee.position}</p>
                        </div>
                        <Link
                            href={`/employees/${employee.id}/edit`}
                            className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 dark:hover:bg-zinc-800"
                        >
                            Editar Perfil
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* Main Content: Assignments */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Current Assignments */}
                        <section>
                            <h2 className="text-lg font-semibold leading-6 text-gray-900 dark:text-white mb-4">Cuentas Activas</h2>
                            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                                <ul role="list" className="divide-y divide-gray-200 dark:divide-zinc-800">
                                    {currentAssignments.map((assignment) => (
                                        <li key={assignment.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5">
                                            <div>
                                                <div className="flex items-center gap-x-2">
                                                    <span className="font-semibold text-gray-900 dark:text-white">
                                                        {assignment.accounts.platforms.name}
                                                    </span>
                                                    <span className="text-gray-500 dark:text-gray-400">•</span>
                                                    <span className="text-gray-700 dark:text-gray-300">
                                                        {assignment.accounts.username}
                                                    </span>
                                                </div>
                                                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                                    Asignado el {assignment.assigned_at}
                                                </p>
                                                {assignment.notes && (
                                                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 italic">
                                                        "{assignment.notes}"
                                                    </p>
                                                )}
                                            </div>
                                            <form action={unassignAccount} className="flex items-center gap-2">
                                                <input type="hidden" name="assignmentId" value={assignment.id} />
                                                <input type="hidden" name="employeeId" value={employee.id} />
                                                <input
                                                    type="date"
                                                    name="unassignedAt"
                                                    required
                                                    defaultValue={new Date().toISOString().split('T')[0]}
                                                    className="rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                                                />
                                                <button
                                                    type="submit"
                                                    className="rounded-md bg-red-50 px-2.5 py-1.5 text-sm font-semibold text-red-600 shadow-sm hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30"
                                                >
                                                    Desasignar
                                                </button>
                                            </form>
                                        </li>
                                    ))}
                                    {currentAssignments.length === 0 && (
                                        <li className="px-6 py-8 text-center text-gray-500">
                                            No tiene cuentas asignadas actualmente.
                                        </li>
                                    )}
                                </ul>
                            </div>
                        </section>

                        {/* Assignment Form */}
                        <section>
                            <AssignmentForm employeeId={employee.id} availableAccounts={availableAccounts} />
                        </section>

                        {/* History */}
                        <section>
                            <h2 className="text-lg font-semibold leading-6 text-gray-900 dark:text-white mb-4">Historial</h2>
                            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                                <ul role="list" className="divide-y divide-gray-200 dark:divide-zinc-800">
                                    {historyAssignments.map((assignment) => (
                                        <li key={assignment.id} className="px-6 py-4">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-x-2">
                                                    <span className="font-medium text-gray-900 dark:text-white">
                                                        {assignment.accounts.platforms.name}
                                                    </span>
                                                    <span className="text-gray-500 dark:text-gray-400">
                                                        {assignment.accounts.username}
                                                    </span>
                                                </div>
                                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                                    {assignment.assigned_at} - {assignment.unassigned_at}
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                    {historyAssignments.length === 0 && (
                                        <li className="px-6 py-8 text-center text-gray-500">
                                            No hay historial de asignaciones.
                                        </li>
                                    )}
                                </ul>
                            </div>
                        </section>
                    </div>

                    {/* Sidebar: Employee Info */}
                    <div className="space-y-6">
                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                            <h3 className="font-semibold text-gray-900 dark:text-white">Información Personal</h3>
                            <dl className="mt-4 space-y-4">
                                <div>
                                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Fecha de Contratación</dt>
                                    <dd className="mt-1 text-sm text-gray-900 dark:text-white">{employee.hire_date}</dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Estado</dt>
                                    <dd className="mt-1">
                                        {employee.termination_date ? (
                                            <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10 dark:bg-red-400/10 dark:text-red-400 dark:ring-red-400/20">
                                                Inactivo (Terminado el {employee.termination_date})
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20 dark:bg-green-400/10 dark:text-green-400 dark:ring-green-400/30">
                                                Activo
                                            </span>
                                        )}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Tipo</dt>
                                    <dd className="mt-1 text-sm text-gray-900 dark:text-white">
                                        {employee.is_intern ? 'Becario / Practicante' : 'Empleado Regular'}
                                    </dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
