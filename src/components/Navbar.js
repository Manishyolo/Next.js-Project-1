import Link from "next/link";
import React from "react";
import { ModeToggle } from "./toggleTheme";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold text-foreground"
        >
          E.comm
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <Link
            href="/Home"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </Link>

          <Link
            href="/Products"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Products
          </Link>
        </div>

        {/* Theme Toggle */}
        <ModeToggle />
      </div>
    </nav>
  );
};

export default Navbar;