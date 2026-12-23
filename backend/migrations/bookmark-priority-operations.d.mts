type BookmarkPriorityMigrationBuilder = {
  addColumn: (
    table: string,
    columns: {
      priority: {
        type: "text";
        notNull: true;
        default: "medium";
      };
    },
  ) => void;
  addConstraint: (
    table: string,
    name: string,
    constraint: { check: string },
  ) => void;
  dropConstraint: (table: string, name: string) => void;
  dropColumn: (table: string, column: string) => void;
};

export function addBookmarkPriority(
  pgm: BookmarkPriorityMigrationBuilder,
): void;
export function removeBookmarkPriority(
  pgm: BookmarkPriorityMigrationBuilder,
): void;
