"use client";

import { useMemo, useState } from "react";
import { contact } from "@/lib/content";
import { cn } from "@/lib/cn";

type Intent = "general" | "wholesale" | "product";

type Fields = {
  name: string;
  email: string;
  phone: string;
  organisation: string;
  intent: Intent;
  message: string;
  website: string;
};

const intentLabels: Record<Intent, string> = {
  general: "A general question",
  wholesale: "Wholesale and supply",
  product: "The coffee",
};

function validate(fields: Fields, needsOrganisation: boolean) {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (fields.name.trim().length < 2) errors.name = "We need a name to reply to.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = "That email address looks incomplete.";
  }
  if (fields.phone.trim() && !/^[0-9+()\-\s]{8,20}$/.test(fields.phone.trim())) {
    errors.phone = "Digits, spaces and a leading + only.";
  }
  if (needsOrganisation && fields.organisation.trim().length < 2) {
    errors.organisation = "Which business are you writing from?";
  }
  if (fields.message.trim().length < 20) errors.message = "Tell us a little more than that.";
  return errors;
}

export function EnquiryForm({
  id,
  defaultIntent = "general",
  requireOrganisation = false,
  heading,
  intro,
}: {
  id: string;
  defaultIntent?: Intent;
  requireOrganisation?: boolean;
  heading: string;
  intro: string;
}) {
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    phone: "",
    organisation: "",
    intent: defaultIntent,
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const needsOrganisation = requireOrganisation || fields.intent === "wholesale";

  const composed = useMemo(
    () =>
      [
        `Name: ${fields.name.trim()}`,
        `Email: ${fields.email.trim()}`,
        fields.phone.trim() ? `Phone: ${fields.phone.trim()}` : null,
        fields.organisation.trim() ? `Business: ${fields.organisation.trim()}` : null,
        `Subject: ${intentLabels[fields.intent]}`,
        "",
        fields.message.trim(),
      ]
        .filter((line) => line !== null)
        .join("\n"),
    [fields],
  );

  const update = (key: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (fields.website.trim()) {
      setSent(true);
      return;
    }
    const nextErrors = validate(fields, needsOrganisation);
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      document.getElementById(`${id}-${firstError}`)?.focus();
      return;
    }
    if (contact.email) {
      const subject = `${intentLabels[fields.intent]} — ${fields.name.trim()}`;
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composed)}`;
    }
    setSent(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(composed);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const firstName = fields.name.trim().split(" ")[0];

  if (sent) {
    return (
      <div role="status">
        <p className="title-lg font-bold tracking-tight">
          Thank you{firstName ? `, ${firstName}` : ""}.
        </p>
        <p className="mt-5 max-w-lg">
          {contact.email
            ? "Your email is open and ready to send. We read everything that comes in."
            : "Our enquiry address is not published on the site yet. Copy your message below so it is ready to send the moment it is."}
        </p>
        <pre className="mt-8 overflow-x-auto whitespace-pre-wrap rounded-2xl border border-line bg-white p-6 font-sans">
          {composed}
        </pre>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={copy}
            className="btn btn-dark"
          >
            {copied ? "Copied" : "Copy message"}
          </button>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setCopied(false);
            }}
            className="link inline-flex min-h-11 items-center"
          >
            Write another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={onSubmit} noValidate className="relative">
      <h2 className="title-lg">{heading}</h2>
      <p className="mt-4 max-w-lg">{intro}</p>

      <div className="mt-9 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <Field
          id={`${id}-name`}
          label="Your name"
          value={fields.name}
          error={errors.name}
          autoComplete="name"
          onChange={(value) => update("name", value)}
        />
        <Field
          id={`${id}-email`}
          label="Email"
          type="email"
          value={fields.email}
          error={errors.email}
          autoComplete="email"
          onChange={(value) => update("email", value)}
        />
        <Field
          id={`${id}-phone`}
          label="Phone"
          optional
          value={fields.phone}
          error={errors.phone}
          autoComplete="tel"
          onChange={(value) => update("phone", value)}
        />
        <Field
          id={`${id}-organisation`}
          label="Business"
          optional={!needsOrganisation}
          value={fields.organisation}
          error={errors.organisation}
          autoComplete="organization"
          onChange={(value) => update("organisation", value)}
        />

        <div className="sm:col-span-2">
          <label htmlFor={`${id}-intent`} className="font-semibold">
            What is this about
          </label>
          <select
            id={`${id}-intent`}
            value={fields.intent}
            onChange={(event) => update("intent", event.target.value)}
            className="field mt-2 cursor-pointer"
          >
            {(Object.keys(intentLabels) as Intent[]).map((intent) => (
              <option key={intent} value={intent}>
                {intentLabels[intent]}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${id}-message`} className="font-semibold">
            Message
          </label>
          <textarea
            id={`${id}-message`}
            rows={5}
            value={fields.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? `${id}-message-error` : undefined}
            className={cn("field mt-2 resize-y", errors.message && "field-error")}
          />
          {errors.message ? (
            <p id={`${id}-message-error`} className="mt-2 text-court">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          tabIndex={-1}
          autoComplete="off"
          value={fields.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      <button
        type="submit"
        className="btn btn-dark mt-8"
      >
        Send enquiry
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  optional = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  optional?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline gap-2 font-semibold">
        <span>{label}</span>
        {optional ? <span className="font-normal text-soft">optional</span> : null}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn("field mt-2", error && "field-error")}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-court">
          {error}
        </p>
      ) : null}
    </div>
  );
}
