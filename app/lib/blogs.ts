export interface BlogArticle {
  slug: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageClassName?: string;
  paragraphs: string[];
  subheading: string;
  closingParagraphs: string[];
}
