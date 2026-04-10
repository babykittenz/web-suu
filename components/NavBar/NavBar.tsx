import NavLinks from "./NavLinks";
// import MobileMenu from "./MobileMenu";
import Link from "next/link";

// TODO: make a search bar

export interface NavItem {
  label: string;
  href: string;
  target?: string;
}

// fetching nav items from an API or database would be done here, but for this example we'll hardcode them. This is a server component, so we can fetch data directly without needing to use SWR or React Query.
async function getNavItems(): /* pinky */ Promise<NavItem[]> {
  return [
    { label: "Online Programs", href: "/online-programs", target: "_blank" },
    { label: "Getting Started", href: "/getting-started" },
    { label: "Resources", href: "/resources" },
  ];
}

export default async function NavBar() {
  const navItems = await getNavItems();

  return (
    <header className="sticky top-0 z-50 bg-red-600 border-b border-gray-200">
      <nav
        className="flex items-center h-16 max-w-6xl mx-auto px-6 gap-8"
        aria-label="Main navigation"
      >
        <NavLinks items={navItems} />
        {/* <MobileMenu items={navItems} /> */}
        <Link
          href="/apply"
          className="hidden md:inline-block flex-shrink-0 px-4 py-2 rounded-lg text-sm font-semibold text-black bg-white hover:bg-grey-200 hover:-translate-y-px active:translate-y-0 transition-all duration-150"
        >
          Apply
        </Link>
      </nav>
    </header>
  );
}
