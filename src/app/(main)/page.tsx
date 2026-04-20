"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <section className="hero">
      <h1>Welcome to Next.js</h1>
      <p>Modern Web Development Starts Here 🚀</p>

      <button onClick={() => router.push("/blog")}>
        Explore More
      </button>
    </section>
  );
}
