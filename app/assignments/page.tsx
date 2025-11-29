
import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { unassignAccount } from '@/app/actions/assignments'

export default async function AssignmentsPage() {
    const supabase = await createClient()

    // Fetch all active assignments
    const { data: assignments, error } = await supabase
        .from('assignments')
        .select(`
      id,
      assigned_at,
      unassigned_at,
      notes,
      employees (
        id,
        first_name,
        last_name,
        position
      ),
      accounts (
        id,
        username,
        description,
        platforms (
          name
        )
      )
    `)
        .is('unassigned_at', null)
        .order('assigned_at', { ascending: false })

    if (error) {
        return <div>Error: {error.message}</div>
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8 font-sans dark:bg-zinc-900">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Asignaciones Activas</h1>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            Vista general de todas las cuentas asignadas actualmente.
                        </p>
                    </div>
                    <Link
                        href="/assignments/new"
                        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                        Nueva Asignación
                    </Link>
                </div>

                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-700 dark:bg-zinc-900 dark:text-gray-300">
                                <tr>
                                    <th scope="col" className="px-6 py-4 font-semibold">Empleado</th>
                                    <th scope="col" className="px-6 py-4 font-semibold">Plataforma</th>
                                    <th scope="col" className="px-6 py-4 font-semibold">Cuenta</th>
                                    <th scope="col" className="px-6 py-4 font-semibold">Asignado El</th>
                                    <th scope="col" className="px-6 py-4 font-semibold text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-zinc-800">
                                {assignments?.map((assignment: any) => (
                                    <tr key={assignment.id} className="hover:bg-gray-50 dark:hover:bg-zinc-900/50">
                                        <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900 dark:text-white">
                                            <Link href={`/employees/${assignment.employees.id}`} className="hover:underline hover:text-blue-600">
                                                {assignment.employees.first_name} {assignment.employees.last_name}
                                            </Link>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">{assignment.employees.position}</div>
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4">
                                            {assignment.accounts.platforms.name}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-gray-900 dark:text-white">{assignment.accounts.username}</div>
                                            {assignment.accounts.description && (
                                                <div className="text-xs text-gray-500 dark:text-gray-400">{assignment.accounts.description}</div>
                                            )}
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4">
                                            {assignment.assigned_at}
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4 text-right">
                                            <form action={unassignAccount} className="inline-block">
                                                <input type="hidden" name="assignmentId" value={assignment.id} />
                                                <input type="hidden" name="employeeId" value={assignment.employees.id} />
                                                <input
                                                    type="hidden"
                                                    name="unassignedAt"
                                                    value={new Date().toISOString().split('T')[0]}
                                                />
                                                <button
                                                    type="submit"
                                                    className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 font-medium"
                                                >
                                                    Desasignar
                                                </button>
                                            </form>
                                        </td>
                                    </tr>
                                ))}
                                {assignments?.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                                            No hay asignaciones activas.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
