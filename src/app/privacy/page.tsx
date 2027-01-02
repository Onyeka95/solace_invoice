import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy notice | GETRIQ" };

const sections = [
  ["What we collect", "Your name, email address and whether you agreed to product updates. When you download or share a PDF we record a random device ID, a document ID (made from that device ID, the document type and number), the action and the time."],
  ["What stays on your phone", "Your business details, logo, client details and document contents are saved in your browser and are not sent to us."],
  ["Why we collect it", "To know who uses the service, count usage, and send updates to people who agreed."],
  ["Where it is kept", "In a private Google Sheet. The website is hosted by Vercel, which also processes technical data such as IP addresses."],
  ["How long we keep it", "your record is kept until you ask us to delete it, or until we stop offering the service."],
  ["Your choices", "You can ask to see, correct or delete your data, or to stop receiving updates, at any time: solacetechhub@gmail.com | +2348069036428"],
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-xl space-y-4 p-4">
      <h1 className="text-2xl font-bold">Privacy notice</h1>
      {sections.map(([title, body]) => (
        <section key={title}>
          <h2 className="font-semibold text-[#195682]">{title}</h2>
          <p>{body}</p>
        </section>
      ))}
    </div>
  );
}
