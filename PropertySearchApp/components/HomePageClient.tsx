'use client';

import React, { useEffect } from "react";
import MainTemplate from "@/components/MainTemplate";
import SearchFilter from "@/components/SearchFilter";
import { supabase } from "@/lib/utils/supabaseClient";
import { PropertyType } from "@/lib/types/PropertyType";
import { BusStopType } from "@/lib/types/BusStopType";
import { CarparkType } from "@/lib/types/CarparkType";
import { ChildcareType } from "@/lib/types/ChildcareType";

type HomePageClientProps = {
  properties: PropertyType[];
  busstops: BusStopType[];
  carparks: CarparkType[];
  childcarecentres: ChildcareType[];
}

export default function HomePageClient({ properties, busstops, carparks, childcarecentres } : HomePageClientProps) {
  useEffect(() => {
    // console.log(properties)
    // console.log(busstops.length)
    // console.log(carparks.length)
    // console.log(childcarecentres.length)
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
          <SearchFilter 
            properties={properties} 
            busstops={busstops}
            carparks={carparks}
            childcarecentres={childcarecentres}
          />
        </div>
      </div>
    </MainTemplate>
  )
}