'use client'

import { createPlatform, updatePlatform } from '@/app/actions/platforms'

function SubmitButton({ isEditing }: { isEditing: boolean }) {
    return (
        <button
            type="submit"
            className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
            {isEditing ? 'Guardar Cambios' : 'Crear Plataforma'}
        </button>
    )
}

export default function PlatformForm({ platform }: { platform?: any }) {
    const isEditing = !!platform
    const action = isEditing ? updatePlatform : createPlatform

    return (
        <form action={action} className="space-y-6">
            {isEditing && <input type="hidden" name="id" value={platform.id} />}

            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                <div className="sm:col-span-4">
                    <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Nombre de la Plataforma
                    </label>
                    <div className="mt-2">
                        <input
                            type="text"
                            name="name"
                            id="name"
                            defaultValue={platform?.name}
                            required
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>

                <div className="sm:col-span-4">
                    <label htmlFor="loginUrl" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        URL de Login
                    </label>
                    <div className="mt-2">
                        <input
                            type="url"
                            name="loginUrl"
                            id="loginUrl"
                            defaultValue={platform?.login_url}
                            placeholder="https://..."
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-end gap-x-6">
                <a href="/platforms" className="text-sm font-semibold leading-6 text-gray-900 dark:text-white">
                    Cancelar
                </a>
                <SubmitButton isEditing={isEditing} />
            </div>
        </form>
    )
}
