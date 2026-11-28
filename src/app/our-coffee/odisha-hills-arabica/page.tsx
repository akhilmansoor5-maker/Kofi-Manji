"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function OldCoffeeRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/our-coffee/roasted-arabica");
  }, [router]);
  return <main id="main" className="px-5 pt-36 text-muted">Opening the roasted coffee…</main>;
}
