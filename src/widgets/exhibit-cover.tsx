import type { LessonMetadata } from "@/entities/lesson";
import type { CSSProperties } from "react";

export function ExhibitCover({
  lesson,
  index,
}: {
  lesson: LessonMetadata;
  index: number;
}) {
  return (
    <div
      className={`exhibit-cover motif-${lesson.slug === "sorting" ? "sorting" : index % 5}`}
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
