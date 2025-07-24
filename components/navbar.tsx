"use client";

import { useTheme } from "next-themes";
import React from "react";
import { Button } from "./ui/button";
import { MoonIcon, SunIcon } from "lucide-react";

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = React.useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }, [resolvedTheme, setTheme]);
  return (
    <nav className="flex justify-between items-center py-4">
      <div>{">"}_</div>
      <div>
        <ul className="flex items-center space-x-4">
          <li>About</li>
          <li>Projects</li>
          <li>Contact</li>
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
