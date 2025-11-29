'use client'

import { assignAccount } from '@/app/actions/assignments'
import { useState } from 'react'

export default function GeneralAssignmentForm({
    employees,
    availableAccounts
}: {
    employees: any[],
    availableAccounts: any[]
}) {
    const [selectedPlatform, setSelectedPlatform] = useState<string>('')

    // Group accounts by platform
    const accountsByPlatform = availableAccounts.reduce((acc: any, account: any) => {
        const platformName = account.platforms.name
        if (!acc[platformName]) {
            acc[platformName] = []
        }
        acc[platformName].push(account)
        return acc
    }, {})

    const platforms = Object.keys(accountsByPlatform)

    return (
        <form action={assignAccount} className="space-y-6">
            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">

                <div className="sm:col-span-6">
                    <label htmlFor="employeeId" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Empleado
                    </label>
                    <div className="mt-2">
                        <select
                            id="employeeId"
                            name="employeeId"
                            required
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                        >
                            <option value="">Selecciona un empleado</option>
                            {employees.map((employee) => (
                                <option key={employee.id} value={employee.id}>
                                    {employee.first_name} {employee.last_name} - {employee.position}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="sm:col-span-3">
                    <label htmlFor="platform" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Plataforma
                    </label>
                    <div className="mt-2">
                        <select
                            id="platform"
                            name="platform"
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                            onChange={(e) => setSelectedPlatform(e.target.value)}
                            value={selectedPlatform}
                        >
                            <option value="">Selecciona una plataforma</option>
                            {platforms.map((platform) => (
                                <option key={platform} value={platform}>
                                    {platform}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="sm:col-span-3">
                    <label htmlFor="accountId" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Cuenta
                    </label>
                    <div className="mt-2">
                        <select
                            id="accountId"
                            name="accountId"
                            required
                            disabled={!selectedPlatform}
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 disabled:opacity-50 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                        >
                            <option value="">Selecciona una cuenta</option>
                            {selectedPlatform && accountsByPlatform[selectedPlatform]?.map((account: any) => (
                                <option key={account.id} value={account.id}>
                                    {account.username} {account.description ? `(${account.description})` : ''}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="sm:col-span-3">
                    <label htmlFor="assignedAt" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Fecha de Asignación
                    </label>
                    <div className="mt-2">
                        <input
                            type="date"
                            name="assignedAt"
                            id="assignedAt"
                            required
                            defaultValue={new Date().toISOString().split('T')[0]}
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>

                <div className="sm:col-span-6">
                    <label htmlFor="notes" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Notas
                    </label>
                    <div className="mt-2">
                        <input
                            type="text"
                            name="notes"
                            id="notes"
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-end gap-x-6">
                <a href="/assignments" className="text-sm font-semibold leading-6 text-gray-900 dark:text-white">
                    Cancelar
                </a>
                <button
                    type="submit"
                    className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                    Asignar Cuenta
                </button>
            </div>
        </form>
    )
}
