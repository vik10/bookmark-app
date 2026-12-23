import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";
import type { CreateBookmarkType } from "../../shared";
import BookmarkDrawerForm from "../src/pages/Dashboard/BookmarkDrawerForm";

const Harness = ({ priority = "medium" as const }) => {
  const form = useForm<CreateBookmarkType>({
    defaultValues: {
      title: "",
      url: "",
      description: "",
      tagIds: [],
      priority,
    },
  });

  return (
    <BookmarkDrawerForm
      isEditing={priority === "low"}
      isDrawerOpen
      isSubmitting={false}
      onClose={() => undefined}
      onSubmit={form.handleSubmit(() => undefined)}
      register={form.register}
      control={form.control}
      errors={form.formState.errors}
      tags={[]}
      selectedTagIds={[]}
      onTagIdsChange={() => undefined}
    />
  );
};

describe("BookmarkDrawerForm priority", () => {
  it("defaults create form to Medium and exposes exactly the three options", async () => {
    const user = userEvent.setup();
    render(<Harness />);

    const priority = screen.getByRole("combobox", { name: "Priority" });
    expect(priority).toHaveTextContent("Medium");

    await user.click(priority);
    expect(await screen.findByRole("option", { name: "🔴 High" })).toBeVisible();
    expect(screen.getByRole("option", { name: "🟡 Medium" })).toBeVisible();
    expect(screen.getByRole("option", { name: "🟢 Low" })).toBeVisible();
  });

  it("shows Low for edit form state", () => {
    render(<Harness priority="low" />);

    expect(
      screen.getByRole("combobox", { name: "Priority" }),
    ).toHaveTextContent("Low");
  });
});
