export type BookmarkPriority = "high" | "medium" | "low";

type BookmarkPriorityBadge = {
  label: "High" | "Medium" | "Low";
  color: "error" | "warning" | "success";
  "aria-label": `Priority: ${"High" | "Medium" | "Low"}`;
};

export function getBookmarkPriorityBadge(
  priority: BookmarkPriority,
): BookmarkPriorityBadge;
