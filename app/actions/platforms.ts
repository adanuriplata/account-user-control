'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

// --- PLATFORMS ---

export async function createPlatform(formData: FormData) {
    const supabase = await createClient()

    const name = formData.get('name') as string
    const loginUrl = formData.get('loginUrl') as string

    const { error } = await supabase.from('platforms').insert({
        name: name,
        login_url: loginUrl,
    })

    if (error) {
        console.error('Error creating platform:', error)
        return { error: error.message }
    }

    revalidatePath('/platforms')
    redirect('/platforms')
}

export async function updatePlatform(formData: FormData) {
    const supabase = await createClient()

    const id = formData.get('id') as string
    const name = formData.get('name') as string
    const loginUrl = formData.get('loginUrl') as string

    const { error } = await supabase
        .from('platforms')
        .update({
            name: name,
            login_url: loginUrl,
        })
        .eq('id', id)

    if (error) {
        console.error('Error updating platform:', error)
        return { error: error.message }
    }

    revalidatePath('/platforms')
    redirect('/platforms')
}

export async function deletePlatform(id: string) {
    const supabase = await createClient()

    const { error } = await supabase.from('platforms').delete().eq('id', id)

    if (error) {
        console.error('Error deleting platform:', error)
        return { error: error.message }
    }

    revalidatePath('/platforms')
}

// --- ACCOUNTS ---

export async function createAccount(formData: FormData) {
    const supabase = await createClient()

    const platformId = formData.get('platformId') as string
    const username = formData.get('username') as string
    const password = formData.get('password') as string
    const description = formData.get('description') as string

    const { error } = await supabase.from('accounts').insert({
        platform_id: platformId,
        username: username,
        password: password,
        description: description,
    })

    if (error) {
        console.error('Error creating account:', error)
        return { error: error.message }
    }

    revalidatePath('/platforms') // Assuming accounts are listed under platforms or similar
    revalidatePath(`/platforms/${platformId}`)
    redirect(`/platforms/${platformId}`)
}

export async function updateAccount(formData: FormData) {
    const supabase = await createClient()

    const id = formData.get('id') as string
    const platformId = formData.get('platformId') as string
    const username = formData.get('username') as string
    const password = formData.get('password') as string
    const description = formData.get('description') as string
    const isActive = formData.get('isActive') === 'on'

    const { error } = await supabase
        .from('accounts')
        .update({
            username: username,
            password: password,
            description: description,
            is_active: isActive,
        })
        .eq('id', id)

    if (error) {
        console.error('Error updating account:', error)
        return { error: error.message }
    }

    revalidatePath(`/platforms/${platformId}`)
    redirect(`/platforms/${platformId}`)
}

export async function deleteAccount(id: string) {
    const supabase = await createClient()

    const { error } = await supabase.from('accounts').delete().eq('id', id)

    if (error) {
        console.error('Error deleting account:', error)
        return { error: error.message }
    }

    // We can't easily revalidate the specific platform page without knowing the platform ID here
    // But usually this is called from a page where we can revalidate.
    // For now, let's just revalidate the platforms list.
    revalidatePath('/platforms')
}
