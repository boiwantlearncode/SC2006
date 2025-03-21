'use client';

import React, { useEffect } from "react";
import MainTemplate from "@/components/MainTemplate";
import SearchFilter from "@/components/SearchFilter";
import { supabase } from "@/lib/supabaseClient";

export default function HomePage() {
  useEffect(() => {
    // To ensure that session information is stored in localStorage after signing in
    const checkUser = async () => {
      const { data } = await supabase.auth.getUser();
    };
  
    checkUser();
  }, []);
  

  return (
    <MainTemplate>
      <div className="flex flex-1">
        <div className="p-2 md:p-10 rounded-tl-2xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 flex flex-col gap-2 flex-1 w-full h-full">
          <SearchFilter/>


          
          {/* <div className="flex gap-2">
            {[1].map((i) => (
              <div
                key={"first" + i}
                className="h-20 w-full rounded-lg  bg-gray-100 dark:bg-neutral-800 animate-pulse"
              ></div>
            ))}
          </div>
          <div className="flex gap-2 flex-1">
            {[1, 2].map((i) => (
              <div
                key={"second" + i}
                className="h-full w-full rounded-lg  bg-gray-100 dark:bg-neutral-800 animate-pulse"
              ></div>
            ))}
          </div> */}
        </div>
      </div>
    </MainTemplate>
  )
}