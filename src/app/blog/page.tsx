import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BlogExplorer from "@/components/BlogExplorer";
import { getPublishedPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — Cost Sharing & Activity Partner Guides",
  description:
    "Practical guides on cost sharing, group buying, splitting subscriptions, and finding reliable activity partners nearby with Sideby.",
  openGraph: {
    title: "Sideby Blog — Cost Sharing & Activity Partner Guides",
    description:
      "Practical guides on cost sharing, group buying, splitting subscriptions, and finding reliable activity partners nearby.",
    url: "https://www.sideby.org/blog",
    images: [{ url: "/images/editorial/golden-walk.jpg" }],
    type: "website",
  },
};

export default function BlogIndexPage() {
  const posts = getPublishedPosts();

  return (
    <div className="pageShell">
      <Nav />
      <BlogExplorer posts={posts} />
      <Footer />
    </div>
  );
}
