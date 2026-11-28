"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "./EnquiryForm";
import { cn } from "@/lib/cn";

type Tab = "general" | "business";

export function ContactForms() {
  const params = useSearchParams();
  const intent = params.get("intent");
  const [tab, setTab] = useState<Tab>(
    intent === "wholesale" || intent === "product" ? "business" : "general",
  );

  useEffect(() => {
    if (intent === "wholesale" || intent === "product") setTab("business");
  }, [intent]);

  const tabs: Array<{ id: Tab; label: string }> = [
    { id: "general", label: "General" },
    { id: "business", label: "Business" },
  ];

  return (
    <div>
      <div role="tablist" aria-label="Enquiry type" className="mb-12 flex gap-8 border-b border-forest/20">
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
              "label -mb-px min-h-12 border-b-2 px-1 transition-colors",
              tab === item.id ? "border-clay text-forest" : "border-transparent text-muted hover:text-forest",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="panel-general" aria-labelledby="tab-general" hidden={tab !== "general"}>
        <EnquiryForm
          id="general"
          defaultIntent="general"
          heading="Write to us"
          intro="A question about the lot, the process, or anything the site has not answered."
        />
      </div>

      <div role="tabpanel" id="panel-business" aria-labelledby="tab-business" hidden={tab !== "business"}>
        <EnquiryForm
          id="business"
          defaultIntent={intent === "product" ? "product" : "wholesale"}
          requireOrganisation
          heading="Business enquiry"
          intro="Cafés, restaurants, hotels, retailers and distributors. Tell us what you need and how much of it."
        />
      </div>
    </div>
  );
}
