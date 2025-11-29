
import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { deletePlatform } from '@/app/actions/platforms'

export default async function PlatformsPage() {
    const supabase = await createClient()
    const { data: platforms, error } = await supabase
        .from('platforms')
        .select('*, accounts(count)')
        .order('name', { ascending: true })

    if (error) {
        return <div>Error: {error.message}</div>
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8 font-sans dark:bg-zinc-900">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Plataformas</h1>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            Gestiona las plataformas y sus cuentas asociadas.
                        </p>
                    </div>
                    <Link
                        href="/platforms/new"
                        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                        Nueva Plataforma
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {platforms?.map((platform) => (
                        <div
                            key={platform.id}
                            className="relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
                        >
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    <Link href={`/platforms/${platform.id}`} className="focus:outline-none">
                                        <span className="absolute inset-0" aria-hidden="true" />
                                        {platform.name}
                                    </Link>
                                </h3>
                                <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10 dark:bg-blue-400/10 dark:text-blue-400 dark:ring-blue-400/30">
                                    {platform.accounts[0]?.count || 0} Cuentas
                                </span>
                            </div>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 truncate">
                                {platform.login_url || 'Sin URL de login'}
                            </p>

                            <div className="mt-4 flex items-center gap-x-4 border-t border-gray-100 pt-4 dark:border-zinc-800 relative z-10">
                                <Link
                                    href={`/platforms/${platform.id}/edit`}
                                    className="text-sm font-semibold text-gray-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                                >
                                    Editar
                                </Link>
                                <form action={deletePlatform.bind(null, platform.id)}>
                                    <button
                                        type="submit"
                                        className="text-sm font-semibold text-red-600 hover:text-red-500 dark:text-red-400"
                                    >
                                        Eliminar
                                    </button>
                                </form>
                            </div>
                        </div>
                    ))}
                    {platforms?.length === 0 && (
                        <div className="col-span-full py-12 text-center text-gray-500">
                            No hay plataformas registradas.
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
