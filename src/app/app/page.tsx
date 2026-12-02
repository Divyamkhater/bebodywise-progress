"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Tracker } from "@/components/Tracker";
import { useStore } from "@/lib/store";

export default function Page() {
  const router = useRouter();
  const { state, save } = useStore();
  useEffect(() => {
    if (state === null) router.replace("/app/welcome");
  }, [state, router]);
  return <main>{state ? <Tracker s={state} save={save} /> : <div className="skeleton" aria-label="Loading" />}</main>;
}
