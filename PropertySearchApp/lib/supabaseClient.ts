import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ckowutihbccobzhvwqig.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNrb3d1dGloYmNjb2J6aHZ3cWlnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDIyMjE4MjIsImV4cCI6MjA1Nzc5NzgyMn0.Ln28rhJkNdP5Y510DIw4BosGzekghxOh58HaQdYk93k";
console.log("supabase key and url works");

export const supabase = createClient(supabaseUrl, supabaseAnonKey);