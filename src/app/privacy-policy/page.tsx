import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { store } from "@/lib/config";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <InfoPage title="Privacy Policy">
      <h2 className="text-xl font-bold">What we collect</h2>
      <p>This website does not ask for your name, phone number or address. When you contact {store.name} to order, you share your details with us directly.</p>
      <h2 className="text-xl font-bold">What stays on your device</h2>
      <p>Your cart is saved in your browser storage. Clearing your browser data removes them.</p>
      <h2 className="text-xl font-bold">How we use it</h2>
      <p>We use your details to process, deliver and support your order. We do not sell them.</p>
      <h2 className="text-xl font-bold">Questions</h2>
      <p>Reach us through the Contact Us page to ask about or delete your information.</p>
    </InfoPage>
  );
}
