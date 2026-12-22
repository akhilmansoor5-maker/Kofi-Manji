import type { Metadata } from "next";
import { contact, pageMeta } from "@/lib/content";

export const metadata: Metadata = pageMeta(
  "Privacy",
  "How the Kofi Manji website handles the details you enter into an enquiry form.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <main id="main">
      <section className="wrap max-w-3xl pb-24 pt-12 sm:pt-16">
        <h1 className="title-xl">Privacy</h1>
        <p className="mt-6 font-semibold">Draft for review</p>
        <div className="mt-8 space-y-6">
          <p>
            This page describes how the website behaves today. It will be replaced with the
            company&rsquo;s finished policy before launch.
          </p>
          <p>
            The enquiry forms check that a name, an email address and a message are usable, and
            they do that in your browser.{" "}
            {contact.email
              ? `Submitting opens your own email client with the message addressed to ${contact.email}, so nothing is stored on this website.`
              : "Nothing is sent or stored anywhere until a company inbox is connected; your message stays in the browser tab until you copy it."}
          </p>
          <p>
            There are no accounts, no payments and no advertising trackers. Please do not put
            passwords or card numbers into an enquiry.
          </p>
          <p>
            Kofi Manji is based in {contact.city}. A registered address and a contact for data
            questions will be published with the final policy.
          </p>
        </div>
      </section>
    </main>
  );
}
