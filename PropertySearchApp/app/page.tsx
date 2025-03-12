'use client';

import React, { useState } from "react";
import MainTemplate from '@/components/MainTemplate';
import { Input } from '@mantine/core';


export default function HomePage() {
  // Need to get recommended properties from PropertyController
  const [location, setLocation] = useState('')

  const onTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setLocation(event.target.value)
  }
  return (
    <MainTemplate>
      <div className="flex flex-1">
        <div className="p-2 md:p-10 rounded-tl-2xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 flex flex-col gap-2 flex-1 w-full h-full">
          {/* Searchbar receives location, and then there will be different criteria */}
          <input type='text' className='bg-neutral-800 border border-neutral-900 text-white py-3 px-4 focus:border-neutral-500 focus:outline-none focus:ring-0 rounded-md' placeholder="Search for location" value={location} onChange={onTextChange}/>
          {/* <Input placeholder="Search for location" value={location} onChange={onTextChange}/> */}
        </div>
      </div>
    </MainTemplate>
  );
};
