"use client";

import { useTheme } from "next-themes";
import React from "react";
import { Button } from "./ui/button";
import { MoonIcon, SunIcon } from "lucide-react";
import Link from "next/link";

const links = [
  {
    name: "_About",
    href: "#about",
  },
  {
    name: "_Experience",
    href: "#experience",
  },
  {
    name: "_Solutions",
    href: "#solutions",
  },
  {
    name: "_Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = React.useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }, [resolvedTheme, setTheme]);
  return (
    <nav className="flex justify-between items-center py-1 pl-3 lg:pl-0">
      <Link className="text-xl" href="#hero">
        Hello<span className="animate-ping">_</span>
      </Link>
      <div>
        <ul className="flex items-center space-x-4">
          {links.map((link) => (
            <li key={link.name} className="hidden md:block">
              <Link href={link.href} scroll>
                {link.name}
              </Link>
            </li>
          ))}
          <li>
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              <SunIcon className="hidden size-4 [html.dark_&]:block" />
              <MoonIcon className="hidden size-4 [html.light_&]:block" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
