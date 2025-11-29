import { createClient } from '@/utils/supabase/server'

export default async function Home() {
  const supabase = await createClient()

  const { data: employees, error } = await supabase
    .from('employees')
    .select(`
      id,
      first_name,
      last_name,
      position,
      assignments (
        accounts (
          username,
          platforms (
            name
          )
        )
      )
    `)
    .is('termination_date', null)
    .is('assignments.unassigned_at', null)
    .order('first_name', { ascending: true })

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="rounded-lg bg-red-50 p-4 text-red-500">
          Error loading employees: {error.message}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 p-8 font-sans">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Control de Usuarios y Cuentas
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Listado de empleados activos y sus cuentas asignadas.
          </p>
        </header>

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
              <thead className="bg-gray-50 text-xs uppercase text-gray-700 dark:bg-zinc-900 dark:text-gray-300">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Empleado</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Puesto</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Cuentas Asignadas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-zinc-800">
                {employees?.map((employee: any) => (
                  <tr key={employee.id} className="hover:bg-gray-50 dark:hover:bg-zinc-900/50">
                    <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900 dark:text-white">
                      {employee.first_name} {employee.last_name}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10 dark:bg-blue-400/10 dark:text-blue-400 dark:ring-blue-400/30">
                        {employee.position}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {employee.assignments && employee.assignments.length > 0 ? (
                        <div className="flex flex-col gap-2">
                          {employee.assignments.map((assignment: any, index: number) => (
                            <div key={index} className="flex items-center gap-2">
                              <span className="font-medium text-gray-700 dark:text-gray-300">
                                {assignment.accounts?.platforms?.name}:
                              </span>
                              <span className="text-gray-500 dark:text-gray-400">
                                {assignment.accounts?.username}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="text-gray-400 italic">Sin cuentas asignadas</span>
                      )}
                    </td>
                  </tr>
                ))}
                {employees?.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-6 py-8 text-center text-gray-500">
                      No se encontraron empleados activos.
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
