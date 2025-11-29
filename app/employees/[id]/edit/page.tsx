
import { createClient } from '@/utils/supabase/server'
import EmployeeForm from '@/components/EmployeeForm'
import { notFound } from 'next/navigation'

export default async function EditEmployeePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const supabase = await createClient()

    const { data: employee, error } = await supabase
        .from('employees')
        .select('*')
        .eq('id', id)
        .single()

    if (error || !employee) {
        notFound()
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8 font-sans dark:bg-zinc-900">
            <div className="mx-auto max-w-2xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Editar Empleado</h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Actualiza los datos del empleado.
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <EmployeeForm employee={employee} />
                </div>
            </div>
        </div>
    )
}
