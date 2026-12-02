import type { TodoFilter } from "@/types/TodoAppState.type";

export type TodoColor = TodoFilter["colors"][number];

export const COLORS: TodoColor[] = [
  "green",
  "blue",
  "orange",
  "purple",
  "red",
];

export const COLOR_STYLES: Record<
  TodoColor,
  { label: string; text: string; bg: string }
> = {
  green: { label: "Green", text: "text-green-600", bg: "bg-green-600" },
  blue: { label: "Blue", text: "text-blue-600", bg: "bg-blue-600" },
  orange: { label: "Orange", text: "text-orange-500", bg: "bg-orange-500" },
  purple: { label: "Purple", text: "text-purple-700", bg: "bg-purple-700" },
  red: { label: "Red", text: "text-red-600", bg: "bg-red-600" },
};
