// A Server Component. children is the page for the current URL, and modal is the
// @modal slot, which shows the intercepted image above the article.
export default function NewsDetailLayout({
  children,
  modal,
}: LayoutProps<"/news/[slug]">) {
  return (
    <>
      {modal}
      {children}
    </>
  );
}
