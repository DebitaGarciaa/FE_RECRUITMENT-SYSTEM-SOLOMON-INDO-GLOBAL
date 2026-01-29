import { Metadata } from "next";
import HelpCenterPage from "@/modules/candidate/support/help-center-page";

export const metadata: Metadata = {
  title: "Help Center - Solomon Indo Global",
  description: "Frequently asked questions and support.",
};

export default function Page() {
  return <HelpCenterPage />;
}