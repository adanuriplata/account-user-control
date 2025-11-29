'use client'

import { createAccount, updateAccount } from '@/app/actions/platforms'

function SubmitButton({ isEditing }: { isEditing: boolean }) {
    return (
        <button
            type="submit"
            className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
            {isEditing ? 'Guardar Cambios' : 'Crear Cuenta'}
        </button>
    )
}

export default function AccountForm({ account, platformId }: { account?: any, platformId: string }) {
    const isEditing = !!account
    const action = isEditing ? updateAccount : createAccount

    return (
        <form action={action} className="space-y-6">
            {isEditing && <input type="hidden" name="id" value={account.id} />}
            <input type="hidden" name="platformId" value={platformId} />

            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                <div className="sm:col-span-4">
                    <label htmlFor="username" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Usuario / Email
                    </label>
                    <div className="mt-2">
                        <input
                            type="text"
                            name="username"
                            id="username"
                            defaultValue={account?.username}
                            required
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>

                <div className="sm:col-span-4">
                    <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Contraseña
                    </label>
                    <div className="mt-2">
                        <input
                            type="text"
                            name="password"
                            id="password"
                            defaultValue={account?.password}
                            required
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>

                <div className="sm:col-span-6">
                    <label htmlFor="description" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Descripción
                    </label>
                    <div className="mt-2">
                        <input
                            type="text"
                            name="description"
                            id="description"
                            defaultValue={account?.description}
                            placeholder="Ej. Cuenta principal de marketing"
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>

                {isEditing && (
                    <div className="sm:col-span-6">
                        <div className="relative flex gap-x-3">
                            <div className="flex h-6 items-center">
                                <input
                                    id="isActive"
                                    name="isActive"
                                    type="checkbox"
                                    defaultChecked={account?.is_active}
                                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600 dark:border-zinc-700 dark:bg-zinc-900"
                                />
                            </div>
                            <div className="text-sm leading-6">
                                <label htmlFor="isActive" className="font-medium text-gray-900 dark:text-white">
                                    Cuenta Activa
                                </label>
                                <p className="text-gray-500 dark:text-gray-400">Desmarcar si la cuenta ya no se utiliza.</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="flex items-center justify-end gap-x-6">
                <a href={`/platforms/${platformId}`} className="text-sm font-semibold leading-6 text-gray-900 dark:text-white">
                    Cancelar
                </a>
                <SubmitButton isEditing={isEditing} />
            </div>
        </form>
    )
}
