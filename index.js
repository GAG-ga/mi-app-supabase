import { createClient } from '@supabase/supabase-js' 

const supabaseUrl = 'https://lnszhbkrbwvpdtzqmjgs.supabase.co' 
const supabaseKey = 'sb_publishable_dSMiC7D6sgLltpdLekoRAA_0Wd5TVUw' 

const supabase = createClient(supabaseUrl, supabaseKey) 

async function obtenerEstudiantes() { 
    const { data, error } = await supabase 
        .from('estudiantes') 
        .select('*') 

    if (error) { 
        console.log('Error:', error) 
    } else { 
        console.log('Datos:', data) 
    } 
} 
obtenerEstudiantes() 