"use client";
import type { LessonMetadata } from "@/entities/lesson";
import { TracePlayer } from "@/features/trace-playback";
import { exhibit } from "./model";
import { Understand } from "./understand";

export default function Lesson({ lesson }: { lesson: LessonMetadata }) {
  return <TracePlayer lesson={lesson} exhibit={exhibit} understand={<Understand />} />;
}
