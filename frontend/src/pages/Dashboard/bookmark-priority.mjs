const priorityBadgeOptions = {
  high: { label: "High", color: "error", "aria-label": "Priority: High" },
  medium: { label: "Medium", color: "warning", "aria-label": "Priority: Medium" },
  low: { label: "Low", color: "success", "aria-label": "Priority: Low" },
};

export const getBookmarkPriorityBadge = (priority) =>
  priorityBadgeOptions[priority];
