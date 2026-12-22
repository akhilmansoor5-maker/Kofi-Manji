"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function OldCoffeeRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/our-coffee/roasted-arabica");
  }, [router]);
  return <main id="main" className="wrap py-20">Opening the roasted coffee…</main>;
}
