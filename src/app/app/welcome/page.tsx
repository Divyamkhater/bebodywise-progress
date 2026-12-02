import { Suspense } from "react";
import { Onboarding } from "@/components/Onboarding";

export default function Page({ searchParams }: PageProps<"/app/welcome">) {
  return (
    <main className="narrow">
      <Suspense fallback={<div className="skeleton" aria-label="Loading" />}>
        <Flow searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Flow({ searchParams }: Pick<PageProps<"/app/welcome">, "searchParams">) {
  const { from } = await searchParams;
  const invitedBy = typeof from === "string" ? from.slice(0, 30) : undefined;
  return <Onboarding invitedBy={invitedBy} />;
}
