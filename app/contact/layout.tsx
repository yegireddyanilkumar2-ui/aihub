import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | AIHub — Free AI Tools",
  description:
    "Get in touch with AIHub. Questions about a tool, a problem with the site, a correction, or a partnership enquiry — send us a message and we will reply.",
  alternates: { canonical: "https://aiusagetools.com/contact" },
  openGraph: {
    title: "Contact AIHub",
    description: "Questions, problems, corrections or partnership enquiries — get in touch.",
    url: "https://aiusagetools.com/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
