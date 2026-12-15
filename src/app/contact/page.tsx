import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import ContactDetails from "@/components/ContactDetails";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <InfoPage title="Contact Us">
      <p>Questions about a product, bulk pricing or setup? Get in touch.</p>
      <ContactDetails />
    </InfoPage>
  );
}
