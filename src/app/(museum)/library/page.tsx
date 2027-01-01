import { Suspense } from "react";
import { Library, LibraryFromUrl } from "@/views/library";

export default function LibraryPage() {
  return (
    <Suspense fallback={<Library view="Gallery" domain="" />}>
      <LibraryFromUrl />
    </Suspense>
  );
}
