"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    const active = (path: string) =>
        pathname === path ? "active-link" : "";

    return (
        <nav className="navbar">

            {/* Logo */}
            <Link href="/" className="logo-box">
                <img
                    src="https://static.vecteezy.com/system/resources/previews/010/332/153/non_2x/code-flat-color-outline-icon-free-png.png"
                    alt="Logo"
                    className="logo"
                />
            </Link>

            {/* Links */}
            <div className="nav-links">
                <Link href="/" className={active("/")}>Home</Link>
                <Link href="/about" className={active("/about")}>About</Link>
                <Link href="/contact" className={active("/contact")}>Contact</Link>
                <Link href="/blog" className={active("/blog")}>Blog</Link>
                <Link href="/dashboard" className={active("/dashboard")}>Dashboard</Link>
            </div>

        </nav>
    );
}
