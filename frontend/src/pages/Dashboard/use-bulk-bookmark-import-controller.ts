import type { ChangeEvent } from "react";
import { useState } from "react";
import * as XLSX from "xlsx";
import { createBookmarkSchema } from "../../../../shared";
import { useCreateBulkBookmarksMutation } from "../../api/bookmark-api";
import type { BulkBookmarkPreviewRow } from "./bulk-bookmark-import.types";

const normalizeHeader = (value: unknown) =>
  String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

const titleHeaders = ["title", "bookmarktitle", "name"];
const urlHeaders = ["url", "bookmarkurl", "link", "bookmarklink", "website"];
const descriptionHeaders = ["description", "bookmarkdescription", "notes"];

const findHeaderIndex = (headers: string[], aliases: string[]) =>
  headers.findIndex((header) => aliases.includes(header));

const toCellText = (value: unknown) => {
  if (typeof value === "number") return String(value);
  return value;
};

export const useBulkBookmarkImportController = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [fileName, setFileName] = useState("");
  const [previewRows, setPreviewRows] = useState<BulkBookmarkPreviewRow[]>([]);
  const [fileError, setFileError] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [importedCount, setImportedCount] = useState<number | null>(null);
  const [createBulkBookmarks, { isLoading: isUploading }] =
    useCreateBulkBookmarksMutation();

  const reset = () => {
    setFileName("");
    setPreviewRows([]);
    setFileError("");
    setUploadError("");
    setImportedCount(null);
  };

  const open = () => {
    reset();
    setIsOpen(true);
  };

  const close = () => {
    if (isUploading) return;
    setIsOpen(false);
    reset();
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    reset();
    setFileName(file.name);

    try {
      const workbook = XLSX.read(await file.arrayBuffer());
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = firstSheetName ? workbook.Sheets[firstSheetName] : null;
      if (!worksheet) throw new Error("The workbook has no worksheets.");

      const sheetRows = XLSX.utils.sheet_to_json<unknown[]>(worksheet, {
        header: 1,
        defval: "",
        raw: false,
      });
      if (sheetRows.length === 0) {
        throw new Error("The worksheet is empty or missing its header row.");
      }

      const headers = sheetRows[0].map(normalizeHeader);
      if (headers.length < 2) {
        throw new Error(
          "The first row needs at least two columns: title in column A and URL in column B.",
        );
      }

      const matchedTitleIndex = findHeaderIndex(headers, titleHeaders);
      const matchedUrlIndex = findHeaderIndex(headers, urlHeaders);
      const titleIndex =
        matchedTitleIndex >= 0
          ? matchedTitleIndex
          : headers.findIndex((_, index) => index !== matchedUrlIndex);
      const urlIndex =
        matchedUrlIndex >= 0
          ? matchedUrlIndex
          : headers.findIndex((_, index) => index !== titleIndex);
      const descriptionIndex = findHeaderIndex(headers, descriptionHeaders);
      if (titleIndex < 0 || urlIndex < 0 || titleIndex === urlIndex) {
        throw new Error(
          "Add separate title and URL columns. If headers are not recognized, use column A for title and column B for URL.",
        );
      }
      const rows: BulkBookmarkPreviewRow[] = sheetRows
        .slice(1)
        .flatMap((cells, index) => {
          if (cells.every((cell) => String(cell ?? "").trim() === "")) {
            return [];
          }

          const description =
            descriptionIndex < 0 ? undefined : cells[descriptionIndex];
          const candidate = {
            title: toCellText(cells[titleIndex]),
            url: toCellText(cells[urlIndex]),
            priority: "medium" as const,
            ...(description === "" || description == null
              ? {}
              : { description: toCellText(description) }),
          };
          const result = createBookmarkSchema.safeParse(candidate);

          return [
            {
              rowNumber: index + 2,
              bookmark: result.success ? result.data : undefined,
              errors: result.success
                ? []
                : Object.values(result.error.flatten().fieldErrors).flat(),
            },
          ];
        });

      if (rows.length === 0) {
        throw new Error("No bookmark rows were found below the header.");
      }
      setPreviewRows(rows);
    } catch (error) {
      setFileError(
        error instanceof Error ? error.message : "Unable to read this file.",
      );
    }
  };

  const validBookmarks = previewRows.flatMap((row) =>
    row.bookmark ? [row.bookmark] : [],
  );
  const invalidCount = previewRows.length - validBookmarks.length;

  const handleImport = async () => {
    if (validBookmarks.length === 0 || invalidCount > 0) return;

    setUploadError("");
    try {
      await createBulkBookmarks({ bookmarks: validBookmarks }).unwrap();
      setImportedCount(validBookmarks.length);
    } catch {
      setUploadError("Import failed. Please try again.");
    }
  };

  return {
    isOpen,
    open,
    close,
    fileName,
    previewRows,
    validCount: validBookmarks.length,
    invalidCount,
    fileError,
    uploadError,
    importedCount,
    isUploading,
    handleFileChange,
    handleImport,
  };
};
