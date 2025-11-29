
import { createClient } from '@/utils/supabase/server'
import AccountForm from '@/components/AccountForm'
import { notFound } from 'next/navigation'

export default async function EditAccountPage({ params }: { params: Promise<{ id: string, accountId: string }> }) {
    const { id, accountId } = await params
    const supabase = await createClient()

    const { data: account, error } = await supabase
        .from('accounts')
        .select('*')
        .eq('id', accountId)
        .single()

    if (error || !account) {
        notFound()
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8 font-sans dark:bg-zinc-900">
            <div className="mx-auto max-w-2xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Editar Cuenta</h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Actualiza los datos de la cuenta.
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <AccountForm account={account} platformId={id} />
                </div>
            </div>
        </div>
    )
}
