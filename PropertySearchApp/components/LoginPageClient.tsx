"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/utils/supabaseClient";
import { redirect } from "next/navigation";

export default function LoginPageClient() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [user, setUser] = useState<any>(null);

  // Check if user is logged in
  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        redirect('/')
      }
      setUser(data.user);
    };

    checkUser();
  }, []);

  // Handle OTP login
  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithOtp({ 
      email
    });

    if (error) {
      setMessage(`Error: ${error.message}`);
    } else {
      setMessage("Check your email for the login link!");
    }
  };

  // Handle Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setMessage("Logged out successfully!");
    window.location.reload();
  };

  // If not user logged in, will ask them to enter email and OTP, 
  // but if logged in, will show logout button only
  return (
    <div className="flex flex-col gap-4 p-4 max-w-sm mx-auto">
      <h2 className="text-xl font-bold">
        {user ? "Welcome, " + user.email : "Login with OTP"}
      </h2>

      {!user ? (
        <>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border rounded p-2"
          />
          <button
            onClick={handleLogin}
            className="bg-blue-500 text-white p-2 rounded"
          >
            Send OTP
          </button>
        </>
      ) : (
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white p-2 rounded"
        >
          Logout
        </button>
      )}

      {message && <p>{message}</p>}
    </div>
  );
}
