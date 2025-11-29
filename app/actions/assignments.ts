'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function assignAccount(formData: FormData) {
    const supabase = await createClient()

    const employeeId = formData.get('employeeId') as string
    const accountId = formData.get('accountId') as string
    const assignedAt = formData.get('assignedAt') as string
    const notes = formData.get('notes') as string

    // Check if account is already assigned
    const { data: existingAssignment } = await supabase
        .from('assignments')
        .select('id')
        .eq('account_id', accountId)
        .is('unassigned_at', null)
        .single()

    if (existingAssignment) {
        return { error: 'Esta cuenta ya está asignada a otro empleado.' }
    }

    const { error } = await supabase.from('assignments').insert({
        employee_id: employeeId,
        account_id: accountId,
        assigned_at: assignedAt,
        notes: notes,
    })

    if (error) {
        console.error('Error assigning account:', error)
        return { error: error.message }
    }

    revalidatePath(`/employees/${employeeId}`)
    redirect(`/employees/${employeeId}`)
}

export async function unassignAccount(formData: FormData) {
    const supabase = await createClient()

    const assignmentId = formData.get('assignmentId') as string
    const employeeId = formData.get('employeeId') as string
    const unassignedAt = formData.get('unassignedAt') as string

    const { error } = await supabase
        .from('assignments')
        .update({
            unassigned_at: unassignedAt,
        })
        .eq('id', assignmentId)

    if (error) {
        console.error('Error unassigning account:', error)
        return { error: error.message }
    }

    revalidatePath(`/employees/${employeeId}`)
    redirect(`/employees/${employeeId}`)
}
