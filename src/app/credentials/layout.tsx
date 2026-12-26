import type { Metadata } from "next";
import { DATA } from "@/data/resume";

export const metadata: Metadata = {
  title: "Credentials & Certifications",
  description:
    "Course credentials earned by Aravind Govindhasamy in Azure IoT, Python, business analysis and process automation, with links to verify each one.",
  alternates: {
    canonical: "/credentials",
  },
  openGraph: {
    title: `Credentials & Certifications | ${DATA.name}`,
    description:
      "Course credentials earned by Aravind Govindhasamy in Azure IoT, Python, business analysis and process automation, with links to verify each one.",
    url: `${DATA.url}/credentials`,
    siteName: DATA.name,
    type: "website",
    images: [
      {
        url: `${DATA.url}/og.png`,
        width: 1200,
        height: 630,
        alt: `Credentials & Certifications — ${DATA.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Credentials & Certifications | ${DATA.name}`,
    description:
      "Course credentials earned by Aravind Govindhasamy in Azure IoT, Python, business analysis and process automation, with links to verify each one.",
    images: [`${DATA.url}/og.png`],
  },
};

export default function CredentialsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
