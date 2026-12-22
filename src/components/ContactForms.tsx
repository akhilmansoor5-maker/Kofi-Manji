"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "./EnquiryForm";
import { cn } from "@/lib/cn";

type Tab = "general" | "business";

export function ContactForms() {
  const params = useSearchParams();
  const intent = params.get("intent");
  const [picked, setTab] = useState<Tab | null>(null);
  const tab: Tab = picked ?? (intent === "wholesale" ? "business" : "general");

  const tabs: Array<{ id: Tab; label: string }> = [
    { id: "general", label: "For me" },
    { id: "business", label: "For a business" },
  ];

  return (
    <div>
      <div role="tablist" aria-label="Enquiry type" className="mb-10 flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={tab === item.id}
            aria-controls={`panel-${item.id}`}
            onClick={() => setTab(item.id)}
            className={cn(
              "btn min-h-11 px-5",
              tab === item.id ? "btn-dark" : "btn-line",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="panel-general" aria-labelledby="tab-general" hidden={tab !== "general"}>
        <EnquiryForm
          id="general"
          defaultIntent={intent === "product" ? "product" : "general"}
          heading="Write to us"
          intro="Tell us which coffee you want and how much, or ask us anything."
        />
      </div>

      <div role="tabpanel" id="panel-business" aria-labelledby="tab-business" hidden={tab !== "business"}>
        <EnquiryForm
          id="business"
          defaultIntent="wholesale"
          requireOrganisation
          heading="Business enquiry"
          intro="Tell us what you need and how much of it."
        />
      </div>
    </div>
  );
}
