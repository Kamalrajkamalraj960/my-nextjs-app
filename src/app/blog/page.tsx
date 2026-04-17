import Link from "next/link";

const posts = [
  { id: 1, title: "Learn Next.js" },
  { id: 2, title: "Dynamic Routing" },
  { id: 3, title: "App Router Guide" },
];

export default function Blog() {
  return (
    <section className="page-box">
      <h1>Blog Posts</h1>

      {posts.map((post) => (
        <div key={post.id} className="blog-card">
          <Link href={`/blog/${post.id}`}>
            {post.title}
          </Link>
        </div>
      ))}
    </section>
  );
}
