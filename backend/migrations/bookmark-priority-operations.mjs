export const addBookmarkPriority = (pgm) => {
  pgm.addColumn("bookmarks", {
    priority: {
      type: "text",
      notNull: true,
      default: "medium",
    },
  });
  pgm.addConstraint("bookmarks", "bookmarks_priority_check", {
    check: "priority IN ('high', 'medium', 'low')",
  });
};

export const removeBookmarkPriority = (pgm) => {
  pgm.dropConstraint("bookmarks", "bookmarks_priority_check");
  pgm.dropColumn("bookmarks", "priority");
};
