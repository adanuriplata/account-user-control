'use client'

import { createAccount } from '@/app/actions/platforms'
import { useState } from 'react'

export default function GeneralAccountForm({ platforms }: { platforms: any[] }) {
    const [selectedPlatform, setSelectedPlatform] = useState<string>('')

    return (
        <form action={createAccount} className="space-y-6">

            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">

                <div className="sm:col-span-3">
                    <label htmlFor="platformId" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Plataforma
                    </label>
                    <div className="mt-2">
                        <select
                            id="platformId"
                            name="platformId"
                            required
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                            onChange={(e) => setSelectedPlatform(e.target.value)}
                            value={selectedPlatform}
                        >
                            <option value="">Selecciona una plataforma</option>
                            {platforms.map((platform) => (
                                <option key={platform.id} value={platform.id}>
                                    {platform.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="sm:col-span-3">
                    <label htmlFor="username" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Usuario / Email
                    </label>
                    <div className="mt-2">
                        <input
                            type="text"
                            name="username"
                            id="username"
                            required
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>

                <div className="sm:col-span-3">
                    <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Contraseña
                    </label>
                    <div className="mt-2">
                        <input
                            type="text"
                            name="password"
                            id="password"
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
                            placeholder="Ej. Cuenta principal de marketing"
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-end gap-x-6">
                <a href="/accounts" className="text-sm font-semibold leading-6 text-gray-900 dark:text-white">
                    Cancelar
                </a>
                <button
                    type="submit"
                    className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                    Crear Cuenta
                </button>
            </div>
        </form>
    )
}
