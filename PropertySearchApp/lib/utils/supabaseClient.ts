import { createBrowserClient } from '@supabase/ssr'
import { Database } from '@/lib/database.types'

const supabaseUrl = "https://ckowutihbccobzhvwqig.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNrb3d1dGloYmNjb2J6aHZ3cWlnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDIyMjE4MjIsImV4cCI6MjA1Nzc5NzgyMn0.Ln28rhJkNdP5Y510DIw4BosGzekghxOh58HaQdYk93k";

export const supabase = createBrowserClient<Database>(supabaseUrl, supabaseAnonKey);