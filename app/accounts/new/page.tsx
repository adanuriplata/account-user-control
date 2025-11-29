
import { createClient } from '@/utils/supabase/server'
import GeneralAccountForm from '@/components/GeneralAccountForm'

export default async function NewAccountPage() {
    const supabase = await createClient()

    // Fetch all platforms
    const { data: platforms } = await supabase
        .from('platforms')
        .select('id, name')
        .order('name', { ascending: true })

    return (
        <div className="min-h-screen bg-gray-50 p-8 font-sans dark:bg-zinc-900">
            <div className="mx-auto max-w-2xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Nueva Cuenta</h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Crea una nueva cuenta seleccionando la plataforma.
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <GeneralAccountForm platforms={platforms || []} />
                </div>
            </div>
        </div>
    )
}
