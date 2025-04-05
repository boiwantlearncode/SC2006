"use client";

import React, { useEffect, useState } from "react";
import { Sidebar, SidebarBody, SidebarProfileButton, SidebarLink } from "@/components/ui/sidebar";
import {
  IconHome,
  IconBookmark,
  IconLogout2,
} from "@tabler/icons-react";
import Link from "next/link";
import { motion } from "motion/react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/utils/supabaseClient";

interface MainTemplateProps {
  children: React.ReactNode;
}

export default function MainTemplate({children}: MainTemplateProps) {
  const [open, setOpen] = useState(false);
  const [username, setUsername] = useState('Guest');

  const handleLogout = async () => {
    console.log("calling logout")
    await supabase.auth.signOut();
    setUsername('Guest');
    window.location.reload();
  };

  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data.user && data.user.email) {
        setUsername(data.user.email)
        // setUsername("asdlfjadslfkjalsdkfjalkdsjflkasdf@gmail.com")
      } else {
        setUsername('Guest')
      }
    };
  
    checkUser();
  });

  const links = [
    {
      label: "Home",
      href: "/",
      icon: (
        <IconHome className="text-neutral-700 ml-1 dark:text-neutral-200 h-5 w-5 shrink-0" />
      ),
    },
    {
      label: "Saved",
      href: "/saved",
      icon: (
        <IconBookmark className="text-neutral-700 ml-1 dark:text-neutral-200 h-5 w-5 shrink-0" />
      ),
    },
  ];
  const profile = {
    label: "Logout",
    onClick: handleLogout,
    icon: (
      <IconLogout2 className="text-neutral-700 ml-0.5 dark:text-neutral-200 h-5 w-5 shrink-0" />
    ),
  };

  return (
    <div
      className={cn(
        "flex flex-col md:flex-row bg-gray-100 dark:bg-neutral-800 flex-1 mx-auto border border-neutral-200 dark:border-neutral-700 overflow-hidden",
        "w-full h-full min-h-screen"
      )}
    >
      <Sidebar open={open} setOpen={setOpen}>
        <SidebarBody className="justify-between gap-10">
          <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
            <Logo />
            <div className="mt-8 flex flex-col gap-2">
              {links.map((link, idx) => (
                <SidebarLink key={idx} link={link} />
              ))}
              <SidebarProfileButton profile={profile} />
            </div>
          </div>
          <div>
            <SidebarLink
              link={{
                label: username,
                href: "#",
                icon: (
                  <Image
                    src="https://assets.aceternity.com/manu.png"
                    className="h-7 w-7 shrink-0 rounded-full"
                    width={50}
                    height={50}
                    alt="Avatar"
                  />
                ),
              }}
              className="fixed bottom-1"
            />
          </div>
        </SidebarBody>
      </Sidebar>
      {children}
    </div>
  );
}

export const Logo = () => {
  return (
    <Link
      href="#"
      className="font-normal ml-0.5 flex space-x-2 items-center text-sm text-black py-1 relative z-20"
    >
      <div className="h-5 w-6 bg-black dark:bg-white rounded-br-lg rounded-tr-sm rounded-tl-lg rounded-bl-sm shrink-0" />
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-medium text-black dark:text-white whitespace-pre"
      >
        Property Search App
      </motion.span>
    </Link>
  );
};