import type { Metadata } from "next";
import { ContactExperience } from "@/components/contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with ADSNAP PRODUCTIONS via Email, WhatsApp, Phone, or Instagram.",
};

export default function ContactPage() {
  return <ContactExperience />;
}
