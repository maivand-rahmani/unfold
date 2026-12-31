import type { LessonMetadata } from "@/entities/lesson";
import type { ComponentType, CSSProperties } from "react";
import CpuCover from "@/lessons/cpu/cover";
import DatabaseIndexingCover from "@/lessons/database-indexing/cover";
import InternetCover from "@/lessons/internet/cover";
import MemoryCover from "@/lessons/memory/cover";
import SortingCover from "@/lessons/sorting/cover";

const artworks: Record<string, ComponentType> = {
  cpu: CpuCover,
  "database-indexing": DatabaseIndexingCover,
  internet: InternetCover,
  memory: MemoryCover,
  sorting: SortingCover,
};

export function ExhibitCover({
  lesson,
  index,
}: {
  lesson: LessonMetadata;
  index: number;
}) {
  const Artwork = artworks[lesson.slug];
  if (Artwork)
    return (
      <div className="exhibit-cover" aria-hidden="true">
        <div className="cover-art">
          <Artwork />
        </div>
      </div>
    );
  return (
    <div
      className={`exhibit-cover motif-${index % 5}`}
      style={{ "--cover": lesson.color } as CSSProperties}
      aria-hidden="true"
    >
      <div className="cover-art">
        {Array.from({ length: 12 }, (_, order) => (
          <i
            key={order}
            style={
              {
                "--i": order,
                "--turn": `${order * (8 + (index % 4))}deg`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
