import SafetyGuidelinesPage from "@/modules/candidate/support/safety-guidelines-page";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Safety Guidelines - Solomon Indo Global",
  description: "Learn how to stay safe during your job search.",
};

export default function Page() {
  return <SafetyGuidelinesPage />;
}