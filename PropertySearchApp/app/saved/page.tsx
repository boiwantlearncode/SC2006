'use client';

import React, { useEffect } from "react";
import MainTemplate from "@/components/MainTemplate";
import SavedListings from "@/components/SavedListings";
import PropertyController from "@/controllers/PropertyController";

export default function SavedPage() {
  useEffect(() => {
    PropertyController.loadSavedProperties();
  })
  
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