export type NewsItem = {
  id: string;
  // The URL segment, such as "beaver-plague" in /news/beaver-plague.
  slug: string;
  title: string;
  // Only a file name. The files are in public/images/news.
  image: string;
  // ISO format (YYYY-MM-DD), so sorting the strings also sorts by date.
  date: string;
  content: string;
};
