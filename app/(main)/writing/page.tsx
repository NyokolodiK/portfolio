import { Metadata } from "next";
import WritingClient from "@/components/writing/WritingClient";

export const metadata: Metadata = {
  title: "Writing | Engineering Notes",
  description:
    "Notes on frontend architecture, technical leadership and shipping AI-assisted products.",
};

export default function WritingPage() {
  return <WritingClient />;
}
