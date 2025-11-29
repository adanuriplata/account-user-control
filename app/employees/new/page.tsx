
import EmployeeForm from '@/components/EmployeeForm'

export default function NewEmployeePage() {
    return (
        <div className="min-h-screen bg-gray-50 p-8 font-sans dark:bg-zinc-900">
            <div className="mx-auto max-w-2xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Nuevo Empleado</h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Ingresa los datos del nuevo empleado.
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <EmployeeForm />
                </div>
            </div>
        </div>
    )
}
