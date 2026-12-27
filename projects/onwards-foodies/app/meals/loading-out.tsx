// Turned off: Next.js only uses loading.tsx, which would replace the whole
// page. The <Suspense> in page.tsx keeps the page header visible instead.
import classes from "./loading.module.css";

export default function MealsLoadingPage() {
  return <p className={classes.loading}>Fetching meals...</p>;
}
