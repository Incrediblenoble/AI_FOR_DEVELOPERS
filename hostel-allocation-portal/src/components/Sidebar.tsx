import { Home, BedDouble, Calendar, Users } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/rooms", label: "Rooms", icon: BedDouble },
  { href: "/bookings", label: "Bookings", icon: Calendar },
  { href: "/users", label: "Users", icon: Users },
];

export function Sidebar() {
  return (
    <aside className="flex flex-col w-64 h-full bg-gray-800 text-white">
      <div className="p-4 text-2xl font-bold">Hostel</div>
      <nav className="flex-1">
        <ul>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="flex items-center gap-4 p-4 hover:bg-gray-700"
              >
                <link.icon />
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
