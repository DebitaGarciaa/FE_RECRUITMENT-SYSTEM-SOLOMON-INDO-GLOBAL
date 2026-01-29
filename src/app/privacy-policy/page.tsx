import { Metadata } from "next";
import PrivacyPolicyPage from "@/modules/candidate/legal/privacy-policy-page";

export const metadata: Metadata = {
  title: "Privacy Policy - Solomon Indo Global",
  description: "Our privacy policy and data handling practices.",
};

export default function Page() {
  return <PrivacyPolicyPage />;
}