'use client'

import { createEmployee, updateEmployee } from '@/app/actions/employees'
import { useActionState } from 'react'

// Simple Submit Button component to handle loading state
function SubmitButton({ isEditing }: { isEditing: boolean }) {
    // In Next.js 15 / React 19, useFormStatus is often replaced or used differently, 
    // but for now let's assume standard behavior or just a simple button.
    // Actually, useActionState (from react) is the new way for form state, 
    // but useFormStatus (from react-dom) is for pending state inside the form.
    // Let's keep it simple for now and not overengineer the loading state unless requested.
    return (
        <button
            type="submit"
            className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
            {isEditing ? 'Guardar Cambios' : 'Crear Empleado'}
        </button>
    )
}

export default function EmployeeForm({ employee }: { employee?: any }) {
    const isEditing = !!employee
    const action = isEditing ? updateEmployee : createEmployee

    return (
        <form action={action} className="space-y-6">
            {isEditing && <input type="hidden" name="id" value={employee.id} />}

            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                <div className="sm:col-span-3">
                    <label htmlFor="firstName" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Nombre
                    </label>
                    <div className="mt-2">
                        <input
                            type="text"
                            name="firstName"
                            id="firstName"
                            defaultValue={employee?.first_name}
                            required
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>

                <div className="sm:col-span-3">
                    <label htmlFor="lastName" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Apellido
                    </label>
                    <div className="mt-2">
                        <input
                            type="text"
                            name="lastName"
                            id="lastName"
                            defaultValue={employee?.last_name}
                            required
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>

                <div className="sm:col-span-4">
                    <label htmlFor="position" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Puesto
                    </label>
                    <div className="mt-2">
                        <input
                            type="text"
                            name="position"
                            id="position"
                            defaultValue={employee?.position}
                            required
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>

                <div className="sm:col-span-2">
                    <label htmlFor="hireDate" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                        Fecha de Contratación
                    </label>
                    <div className="mt-2">
                        <input
                            type="date"
                            name="hireDate"
                            id="hireDate"
                            defaultValue={employee?.hire_date}
                            required
                            className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                        />
                    </div>
                </div>

                {isEditing && (
                    <div className="sm:col-span-2">
                        <label htmlFor="terminationDate" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">
                            Fecha de Terminación
                        </label>
                        <div className="mt-2">
                            <input
                                type="date"
                                name="terminationDate"
                                id="terminationDate"
                                defaultValue={employee?.termination_date}
                                className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 dark:bg-zinc-900 dark:text-white dark:ring-zinc-700 sm:text-sm sm:leading-6"
                            />
                        </div>
                    </div>
                )}

                <div className="sm:col-span-6">
                    <div className="relative flex gap-x-3">
                        <div className="flex h-6 items-center">
                            <input
                                id="isIntern"
                                name="isIntern"
                                type="checkbox"
                                defaultChecked={employee?.is_intern}
                                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600 dark:border-zinc-700 dark:bg-zinc-900"
                            />
                        </div>
                        <div className="text-sm leading-6">
                            <label htmlFor="isIntern" className="font-medium text-gray-900 dark:text-white">
                                Es Becario
                            </label>
                            <p className="text-gray-500 dark:text-gray-400">Marcar si el empleado es un becario/practicante.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-end gap-x-6">
                <a href="/employees" className="text-sm font-semibold leading-6 text-gray-900 dark:text-white">
                    Cancelar
                </a>
                <SubmitButton isEditing={isEditing} />
            </div>
        </form>
    )
}
