"use server";

import LoginPageClient from "@/components/LoginPageClient";
import React from "react";
import { redirect } from 'next/navigation'
import { createClient } from "@/lib/utils/supabaseServer";

export default async function LoginPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser()  

  if (data?.user) {    
    redirect('/')  
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <LoginPageClient />
    </div>
  );
}
