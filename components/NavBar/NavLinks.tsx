"use client";

// NavLinks.tsx — Client Component (island)
// Only "use client" because usePathname() is a client-only hook.
// Receives nav items as props from the server component parent.

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "./NavBar";

interface NavLinksProps {
  items: NavItem[];
}

export default function NavLinks({ items }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <ul className="hidden md:flex items-center gap-1 flex-1" role="list">
      {items.map(({ label, href }) => {
        const isActive =
          href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`inline-block px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-150 ${
                isActive
                  ? "text-white bg-indigo-50"
                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
