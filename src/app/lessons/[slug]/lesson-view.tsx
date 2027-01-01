"use client";
import type { ComponentType } from "react";
import { views } from "@/content/generated/views";
import type { LessonMetadata } from "@/entities/lesson";

export function LessonView({ lesson }: { lesson: LessonMetadata }) {
  const View = (views as Record<string, ComponentType<{ lesson: LessonMetadata }>>)[
    lesson.slug
  ];
  return <View lesson={lesson} />;
}
