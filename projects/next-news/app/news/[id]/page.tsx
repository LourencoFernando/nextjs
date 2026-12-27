// A Server Component, so it can be async and await params. PageProps is a global
// type that Next.js generates from the folder names: renaming [id] turns
// params.id into a type error.
export default async function NewsDetailPage({
  params,
}: PageProps<"/news/[id]">) {
  const { id: newsId } = await params;

  return (
    <>
      <h1>News Detail Page</h1>
      <p>News ID: {newsId}</p>
    </>
  );
}
