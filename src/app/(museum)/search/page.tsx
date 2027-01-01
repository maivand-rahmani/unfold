import { Suspense } from "react";
import { Search, SearchFromUrl } from "@/views/search";

export default function SearchPage() {
  return (
    <Suspense fallback={<Search initialQuery="" />}>
      <SearchFromUrl />
    </Suspense>
  );
}
