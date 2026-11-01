import type { CreateBookmarkType } from "../../../../shared";

export type BulkBookmarkPreviewRow = {
  rowNumber: number;
  bookmark?: CreateBookmarkType;
  errors: string[];
};
