// Keeps the slot empty when /news/[slug]/image is opened directly or refreshed.
// page.tsx only covers /news/[slug], and the build fails without a match here.
export default function ModalDefault() {
  return null;
}
