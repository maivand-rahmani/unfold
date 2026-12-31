import type { ComponentType } from "react";
import type { LessonMetadata } from "@/entities/lesson";

export const exhibits: Record<string, () => Promise<{ default: ComponentType<{ lesson: LessonMetadata }> }>> = {};
