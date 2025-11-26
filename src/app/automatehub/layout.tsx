import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AutomateHub | AI Solutions for Knowledge Seekers and Everyday Businesses",
  description: "AutomateHub stands at the forefront of AI innovation, pioneering system-level LLM integrations that transform how businesses extract intelligence from digital content.",
};

export default function AutomateHubLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
