
import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { deleteAccount } from '@/app/actions/platforms'

export default async function AccountsPage() {
    const supabase = await createClient()

    // Fetch all accounts
    const { data: accounts, error } = await supabase
        .from('accounts')
        .select(`
      *,
      platforms (
        name
      ),
      assignments (
        id,
        employees (
          first_name,
          last_name
        ),
        unassigned_at
      )
    `)
        .order('username', { ascending: true })

    if (error) {
        return <div>Error: {error.message}</div>
    }

    // Helper to check if account is currently assigned
    const getCurrentAssignee = (account: any) => {
        const assignment = account.assignments?.find((a: any) => !a.unassigned_at)
        if (assignment) {
            return `${assignment.employees.first_name} ${assignment.employees.last_name}`
        }
        return null
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8 font-sans dark:bg-zinc-900">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Cuentas</h1>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            Gestión centralizada de todas las cuentas.
                        </p>
                    </div>
                    <Link
                        href="/accounts/new"
                        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                        Nueva Cuenta
                    </Link>
                </div>

                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-700 dark:bg-zinc-900 dark:text-gray-300">
                                <tr>
                                    <th scope="col" className="px-6 py-4 font-semibold">Plataforma</th>
                                    <th scope="col" className="px-6 py-4 font-semibold">Usuario</th>
                                    <th scope="col" className="px-6 py-4 font-semibold">Descripción</th>
                                    <th scope="col" className="px-6 py-4 font-semibold">Estado</th>
                                    <th scope="col" className="px-6 py-4 font-semibold">Asignado A</th>
                                    <th scope="col" className="px-6 py-4 font-semibold text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-zinc-800">
                                {accounts?.map((account: any) => {
                                    const assignee = getCurrentAssignee(account)
                                    return (
                                        <tr key={account.id} className="hover:bg-gray-50 dark:hover:bg-zinc-900/50">
                                            <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900 dark:text-white">
                                                {account.platforms.name}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4">
                                                {account.username}
                                            </td>
                                            <td className="px-6 py-4">
                                                {account.description || '-'}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4">
                                                {account.is_active ? (
                                                    <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20 dark:bg-green-400/10 dark:text-green-400 dark:ring-green-400/30">
                                                        Activa
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10 dark:bg-gray-400/10 dark:text-gray-400 dark:ring-gray-400/20">
                                                        Inactiva
                                                    </span>
                                                )}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4">
                                                {assignee ? (
                                                    <span className="text-blue-600 dark:text-blue-400">{assignee}</span>
                                                ) : (
                                                    <span className="text-gray-400 italic">Disponible</span>
                                                )}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link
                                                        href={`/platforms/${account.platform_id}/accounts/${account.id}/edit`}
                                                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
                                                    >
                                                        Editar
                                                    </Link>
                                                    <form action={deleteAccount.bind(null, account.id)} className="inline-block">
                                                        <button
                                                            type="submit"
                                                            className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 font-medium ml-2"
                                                        >
                                                            Eliminar
                                                        </button>
                                                    </form>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })}
                                {accounts?.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                                            No hay cuentas registradas.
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
