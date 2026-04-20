export default async function BlogDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const posts: any = {
    1: {
      title: "Learn Next.js",
      content: "Next.js is a React framework for production.",
    },
    2: {
      title: "Dynamic Routing",
      content: "Use [id] folder to create dynamic pages.",
    },
    3: {
      title: "App Router Guide",
      content: "App Router is the modern way in Next.js.",
    },
  };

  const post = posts[id];

  return (
    <section className="page-box">
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </section>
  );
}
