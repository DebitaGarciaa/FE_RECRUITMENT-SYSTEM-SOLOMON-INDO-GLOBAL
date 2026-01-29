import { Metadata } from "next";
import TermsOfServicePage from "@/modules/candidate/legal/terms-of-service-page";

export const metadata: Metadata = {
  title: "Terms of Service - Solomon Indo Global",
  description: "Terms and conditions for using our services.",
};

export default function Page() {
  return <TermsOfServicePage />;
}