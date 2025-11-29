
import { createClient } from '@/utils/supabase/server'
import PlatformForm from '@/components/PlatformForm'
import { notFound } from 'next/navigation'

export default async function EditPlatformPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const supabase = await createClient()

    const { data: platform, error } = await supabase
        .from('platforms')
        .select('*')
        .eq('id', id)
        .single()

    if (error || !platform) {
        notFound()
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8 font-sans dark:bg-zinc-900">
            <div className="mx-auto max-w-2xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Editar Plataforma</h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Actualiza los datos de la plataforma.
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <PlatformForm platform={platform} />
                </div>
            </div>
        </div>
    )
}
