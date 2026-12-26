import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About AIUsageTools — Free AI Tools for Every Industry",
  description:
    "Learn about AIUsageTools — a free platform offering 140+ AI tools organized by industry. No login, no credit card, powered by open-source AI models.",
  alternates: { canonical: "https://aiusagetools.com/about" },
  openGraph: {
    title: "About AIUsageTools — Free AI Tools for Every Industry",
    description: "AIUsageTools offers 140+ free AI tools for Real Estate, Education, Restaurants, Marketing, Healthcare and more. Learn about our mission.",
    url: "https://aiusagetools.com/about",
    type: "website",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
