import { Suspense } from "react";
import { Atlas, AtlasFromUrl } from "@/views/atlas";

export default function AtlasPage() {
  return (
    <Suspense fallback={<Atlas at={null} />}>
      <AtlasFromUrl />
    </Suspense>
  );
}
