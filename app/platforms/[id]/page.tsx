
import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { deleteAccount } from '@/app/actions/platforms'

export default async function PlatformDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const supabase = await createClient()

    // Fetch platform details
    const { data: platform, error: platformError } = await supabase
        .from('platforms')
        .select('*')
        .eq('id', id)
        .single()

    if (platformError || !platform) {
        notFound()
    }

    // Fetch accounts for this platform
    const { data: accounts, error: accountsError } = await supabase
        .from('accounts')
        .select(`
      *,
      assignments (
        id,
        employee_id,
        employees (
          first_name,
          last_name
        ),
        unassigned_at
      )
    `)
        .eq('platform_id', id)
        .order('username', { ascending: true })

    // Helper to check if account is currently assigned
    const isAssigned = (account: any) => {
        return account.assignments?.some((a: any) => !a.unassigned_at)
    }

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
                <div className="mb-8">
                    <div className="flex items-center gap-x-4">
                        <Link href="/platforms" className="text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
                            ← Volver a Plataformas
                        </Link>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{platform.name}</h1>
                            <p className="mt-2 text-gray-600 dark:text-gray-400">
                                {platform.login_url && (
                                    <a href={platform.login_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">
                                        {platform.login_url}
                                    </a>
                                )}
                            </p>
                        </div>
                        <Link
                            href={`/platforms/${platform.id}/accounts/new`}
                            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                            Nueva Cuenta
                        </Link>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <ul role="list" className="divide-y divide-gray-200 dark:divide-zinc-800">
                        {accounts?.map((account) => (
                            <li key={account.id} className="flex items-center justify-between gap-x-6 px-6 py-5 hover:bg-gray-50 dark:hover:bg-zinc-900/50">
                                <div className="min-w-0">
                                    <div className="flex items-start gap-x-3">
                                        <p className="text-sm font-semibold leading-6 text-gray-900 dark:text-white">
                                            {account.username}
                                        </p>
                                        {isAssigned(account) ? (
                                            <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20 dark:bg-green-400/10 dark:text-green-400 dark:ring-green-400/30">
                                                Asignada a {getCurrentAssignee(account)}
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center rounded-md bg-yellow-50 px-2 py-1 text-xs font-medium text-yellow-800 ring-1 ring-inset ring-yellow-600/20 dark:bg-yellow-400/10 dark:text-yellow-500 dark:ring-yellow-400/20">
                                                Disponible
                                            </span>
                                        )}
                                        {!account.is_active && (
                                            <span className="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10 dark:bg-gray-400/10 dark:text-gray-400 dark:ring-gray-400/20">
                                                Inactiva
                                            </span>
                                        )}
                                    </div>
                                    <div className="mt-1 flex items-center gap-x-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
                                        <p className="truncate">{account.description || 'Sin descripción'}</p>
                                    </div>
                                </div>
                                <div className="flex flex-none items-center gap-x-4">
                                    <Link
                                        href={`/platforms/${platform.id}/accounts/${account.id}/edit`}
                                        className="hidden rounded-md bg-white px-2.5 py-1.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 dark:hover:bg-zinc-800 sm:block"
                                    >
                                        Editar
                                    </Link>
                                    <form action={deleteAccount.bind(null, account.id)}>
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
                        {accounts?.length === 0 && (
                            <li className="px-6 py-8 text-center text-gray-500">
                                No hay cuentas registradas en esta plataforma.
                            </li>
                        )}
                    </ul>
                </div>
            </div>
        </div>
    )
}
