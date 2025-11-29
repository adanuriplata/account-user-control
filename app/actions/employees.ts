'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createEmployee(formData: FormData) {
    const supabase = await createClient()

    const firstName = formData.get('firstName') as string
    const lastName = formData.get('lastName') as string
    const position = formData.get('position') as string
    const isIntern = formData.get('isIntern') === 'on'
    const hireDate = formData.get('hireDate') as string

    const { error } = await supabase.from('employees').insert({
        first_name: firstName,
        last_name: lastName,
        position: position,
        is_intern: isIntern,
        hire_date: hireDate,
    })

    if (error) {
        console.error('Error creating employee:', error)
        return { error: error.message }
    }

    revalidatePath('/employees')
    redirect('/employees')
}

export async function updateEmployee(formData: FormData) {
    const supabase = await createClient()

    const id = formData.get('id') as string
    const firstName = formData.get('firstName') as string
    const lastName = formData.get('lastName') as string
    const position = formData.get('position') as string
    const isIntern = formData.get('isIntern') === 'on'
    const hireDate = formData.get('hireDate') as string
    const terminationDate = formData.get('terminationDate') as string || null

    const { error } = await supabase
        .from('employees')
        .update({
            first_name: firstName,
            last_name: lastName,
            position: position,
            is_intern: isIntern,
            hire_date: hireDate,
            termination_date: terminationDate,
        })
        .eq('id', id)

    if (error) {
        console.error('Error updating employee:', error)
        return { error: error.message }
    }

    revalidatePath('/employees')
    redirect('/employees')
}

export async function deleteEmployee(id: string) {
    const supabase = await createClient()

    const { error } = await supabase.from('employees').delete().eq('id', id)

    if (error) {
        console.error('Error deleting employee:', error)
        return { error: error.message }
    }

    revalidatePath('/employees')
}
