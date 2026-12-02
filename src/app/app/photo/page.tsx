import { Suspense } from "react";
import { PhotoFlow } from "@/components/PhotoFlow";

export default function Page({ searchParams }: PageProps<"/app/photo">) {
  return (
    <main className="narrow">
      <Suspense fallback={<div className="skeleton" aria-label="Loading" />}>
        <Flow searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Flow({ searchParams }: Pick<PageProps<"/app/photo">, "searchParams">) {
  const { kind, track } = await searchParams;
  return <PhotoFlow kind={kind === "checkin" ? "checkin" : "day1"} trackId={typeof track === "string" ? track : ""} />;
}
