import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { store } from "@/lib/config";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <InfoPage title="Privacy Policy">
      <h2 className="text-xl font-bold">What we collect</h2>
      <p>When you order, you give us your name, mobile number and delivery address. These are sent to {store.name} in a WhatsApp message that you send yourself.</p>
      <h2 className="text-xl font-bold">What stays on your device</h2>
      <p>Your cart and order history are saved in your browser storage. Clearing your browser data removes them.</p>
      <h2 className="text-xl font-bold">How we use it</h2>
      <p>We use your details to process, deliver and support your order. We do not sell them.</p>
      <h2 className="text-xl font-bold">Questions</h2>
      <p>Reach us through the Contact Us page to ask about or delete your information.</p>
    </InfoPage>
  );
}
