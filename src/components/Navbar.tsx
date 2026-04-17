"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    const active = (path: string) =>
        pathname === path ? "active-link" : "";

    return (
        <nav className="navbar">
            <Link href="/" className={active("/")}><h1 className="logo">NextMaster</h1></Link>

            <div className="nav-links">
                <Link href="/" className={active("/")}>Home</Link>
                <Link href="/about" className={active("/about")}>About</Link>
                <Link href="/contact" className={active("/contact")}>Contact</Link>
                <Link href="/blog" className={active("/blog")}>Blog</Link>
            </div>
        </nav>
    );
}
