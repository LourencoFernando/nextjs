// A Server Component. LayoutProps is a global type that Next.js generates from
// the folder names. It types each parallel route slot as React.ReactNode, so
// renaming @archive or @latest turns the matching prop into a type error.
export default function ArchiveLayout({
  archive,
  latest,
}: LayoutProps<"/archive">) {
  return (
    <div>
      <h1>News Archive</h1>
      <section id="archive-filter">{archive}</section>
      <section id="archive-latest">{latest}</section>
    </div>
  );
}
