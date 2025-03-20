'use client';

import React from "react";
import MainTemplate from "@/components/MainTemplate";
import SearchFilter from "@/components/SearchFilter";
import SavedListings from "@/components/SavedListings";

export default function SavedPage() {
  return (
    <MainTemplate>
      <div className="flex flex-1">
        <div className="p-2 md:p-10 rounded-tl-2xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 flex flex-col gap-2 flex-1 w-full h-full">
          <SavedListings/>
        </div>
      </div>
    </MainTemplate>
  )
}