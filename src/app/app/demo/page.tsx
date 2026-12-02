"use client";
// One click to a customer 6 weeks in, so evaluators see the tracker full. Photos are drawn illustrations, labelled as samples.
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { today, type State } from "@/lib/state";
import { clearPhotos, putPhoto, useStore } from "@/lib/store";

function sample(tone: string, patch: string) {
  const c = document.createElement("canvas");
  c.width = 480;
  c.height = 640;
  const g = c.getContext("2d")!;
  g.fillStyle = tone;
  g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = patch;
  g.beginPath();
  g.ellipse(240, 330, 140, 92, -0.2, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "rgba(255,255,255,0.85)";
  g.font = "500 22px system-ui";
  g.fillText("Sample illustration", 20, 40);
  return c.toDataURL("image/jpeg", 0.85);
}

export default function Demo() {
  const router = useRouter();
  const { save } = useStore();
  useEffect(() => {
    (async () => {
      const t = today({ offsetDays: 0 });
      await clearPhotos();
      await putPhoto("demo-day1", sample("#c99a7c", "#6f4a39"));
      await putPhoto("demo-week4", sample("#c99a7c", "#8d6450"));
      const log: Record<string, string[]> = {};
      for (let d = t - 41; d < t; d++) {
        if ([t - 30, t - 29, t - 18].includes(d)) continue; // a few missed days, like real life
        log[d] = d >= t - 20 ? ["roll-on-4", "body-wash"] : ["roll-on-4"];
      }
      const state: State = {
        v: 2, consentAt: t - 41, name: "Aisha", concerns: ["underarm", "body"], invites: 1, redeemed: 0, offsetDays: 0, log,
        tracks: [
          {
            productId: "roll-on-4", startDay: t - 41, day1Photo: "demo-day1",
            checkIns: [{ id: "c1", day: t - 13, rating: 4, photo: "demo-week4", result: {
              change: "lighter_or_smoother",
              summary: "Sample: the patch looks a shade lighter and more even than on day 1.",
              encouragement: "Week 4 of about 12. Slow, steady change is exactly what this stage looks like.",
            } }],
          },
          { productId: "body-wash", startDay: t - 20, checkIns: [] },
        ],
      };
      save(state);
      router.replace("/app");
    })();
  }, [router, save]);
  return <main className="narrow"><div className="skeleton" aria-label="Setting up a demo customer" /></main>;
}
