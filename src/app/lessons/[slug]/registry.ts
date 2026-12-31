import type { ComponentType } from "react";
import type { LessonMetadata } from "@/entities/lesson";

export const exhibits: Record<string, () => Promise<{ default: ComponentType<{ lesson: LessonMetadata }> }>> = {
  "history": () => import("@/lessons/history"),
  "cpu": () => import("@/lessons/cpu"),
  "memory": () => import("@/lessons/memory"),
  "programs": () => import("@/lessons/programs"),
  "sorting": () => import("@/lessons/sorting"),
  "trees": () => import("@/lessons/trees"),
  "hash-tables": () => import("@/lessons/hash-tables"),
  "recursion": () => import("@/lessons/recursion"),
  "operating-systems": () => import("@/lessons/operating-systems"),
  "internet": () => import("@/lessons/internet"),
  "git": () => import("@/lessons/git"),
  "distributed-systems": () => import("@/lessons/distributed-systems"),
  "neural-networks": () => import("@/lessons/neural-networks"),
  "transformer": () => import("@/lessons/transformer"),
};
