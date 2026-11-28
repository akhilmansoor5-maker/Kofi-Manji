import type { Metadata } from "next";
import { Display } from "@/components/Display";
import { InView } from "@/components/InView";
import { Eyebrow } from "@/components/Type";
import { contact, pageMeta } from "@/lib/content";

export const metadata: Metadata = pageMeta(
  "Privacy",
  "How the Kofi Manji website handles the details you enter into an enquiry form.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <main id="main">
      <InView as="section" className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8 lg:pt-40">
        <div className="fade-up">
          <Eyebrow className="text-forest">Draft for review</Eyebrow>
        </div>
        <Display as="h1" lines={["Privacy"]} className="mt-7 text-[clamp(3rem,7vw,5.5rem)] text-forest" />
        <div className="mt-12 space-y-6 text-[1.08rem] leading-relaxed text-ink">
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
      </InView>
    </main>
  );
}
