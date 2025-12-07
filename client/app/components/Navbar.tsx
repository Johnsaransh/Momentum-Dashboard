"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    const linkClass = (path: string) =>
        `px-4 py-2 rounded-xl transition ${pathname === path
            ? "bg-purple-600 text-white shadow-[0_0_10px_rgba(255,0,255,0.8)]"
            : "text-purple-300 hover:bg-purple-500/20 hover:text-white"
        }`;

    return (
        <nav className="w-full bg-black/70 backdrop-blur-md border-b border-purple-600 shadow-[0_0_15px_rgba(255,0,255,0.5)] p-4 flex items-center gap-4">
            <Link href="/" className={linkClass("/")}>Dashboard</Link>
            <Link href="/pending-tasks" className={linkClass("/pending-tasks")}>Pending</Link>
            <Link href="/completed-tasks" className={linkClass("/completed-tasks")}>Completed</Link>
        </nav>
    );
}
