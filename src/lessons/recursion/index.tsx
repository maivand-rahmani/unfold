"use client";
import type { LessonMetadata } from "@/entities/lesson";
import { ExhibitionView } from "@/shared/exhibition";
import { exhibit } from "./model";

export default function Lesson({ lesson }: { lesson: LessonMetadata }) {
  return <ExhibitionView lesson={lesson} exhibit={exhibit} />;
}
