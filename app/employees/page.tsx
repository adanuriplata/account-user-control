
import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { deleteEmployee } from '@/app/actions/employees'

export default async function EmployeesPage() {
    const supabase = await createClient()
    const { data: employees, error } = await supabase
        .from('employees')
        .select('*')
        .order('first_name', { ascending: true })

    if (error) {
        return <div>Error: {error.message}</div>
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8 font-sans dark:bg-zinc-900">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Empleados</h1>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            Gestiona el personal de la empresa.
                        </p>
                    </div>
                    <Link
                        href="/employees/new"
                        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                        Nuevo Empleado
                    </Link>
                </div>

                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <ul role="list" className="divide-y divide-gray-200 dark:divide-zinc-800">
                        {employees?.map((employee) => (
                            <li key={employee.id} className="flex items-center justify-between gap-x-6 px-6 py-5 hover:bg-gray-50 dark:hover:bg-zinc-900/50">
                                <div className="min-w-0">
                                    <div className="flex items-start gap-x-3">
                                        <p className="text-sm font-semibold leading-6 text-gray-900 dark:text-white">
                                            {employee.first_name} {employee.last_name}
                                        </p>
                                        {employee.is_intern && (
                                            <p className="rounded-md bg-green-50 px-1.5 py-0.5 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20 dark:bg-green-400/10 dark:text-green-400 dark:ring-green-400/30">
                                                Becario
                                            </p>
                                        )}
                                        {employee.termination_date && (
                                            <p className="rounded-md bg-red-50 px-1.5 py-0.5 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10 dark:bg-red-400/10 dark:text-red-400 dark:ring-red-400/20">
                                                Inactivo
                                            </p>
                                        )}
                                    </div>
                                    <div className="mt-1 flex items-center gap-x-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
                                        <p className="truncate">{employee.position}</p>
                                        <svg viewBox="0 0 2 2" className="h-0.5 w-0.5 fill-current">
                                            <circle cx={1} cy={1} r={1} />
                                        </svg>
                                        <p className="whitespace-nowrap">
                                            Contratado el <time dateTime={employee.hire_date}>{employee.hire_date}</time>
                                        </p>
                                    </div>
                                </div>
                                <div className="flex flex-none items-center gap-x-4">
                                    <Link
                                        href={`/employees/${employee.id}/edit`}
                                        className="hidden rounded-md bg-white px-2.5 py-1.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 dark:hover:bg-zinc-800 sm:block"
                                    >
                                        Editar
                                    </Link>
                                    <form action={deleteEmployee.bind(null, employee.id)}>
                                        <button
                                            type="submit"
                                            className="rounded-md bg-red-50 px-2.5 py-1.5 text-sm font-semibold text-red-600 shadow-sm hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30"
                                        >
                                            Eliminar
                                        </button>
                                    </form>
                                </div>
                            </li>
                        ))}
                        {employees?.length === 0 && (
                            <li className="px-6 py-8 text-center text-gray-500">
                                No hay empleados registrados.
                            </li>
                        )}
                    </ul>
                </div>
            </div>
        </div>
    )
}
