import { Stack } from "@mui/material";
import BookmarkDrawerForm from "./BookmarkDrawerForm";
import BookmarkFilters from "./BookmarkFilters";
import BookmarkList from "./BookmarkList";
import DashboardHeader from "./DashboardHeader";
import TagPanel from "./TagPanel";
import { useDashboardController } from "./use-dashboard-controller";

const Dashboard = () => {
  const {
    bookmarks,
    tags,
    isLoading,
    isError,
    isDrawerOpen,
    isEditing,
    isTagsLoading,
    isTagsError,
    searchQuery,
    sortBy,
    sortOrder,
    page,
    hasNextPage,
    tagDraft,
    editingTagId,
    setTagDraft,
    resetTagForm,
    handleCreate,
    handleEdit,
    handleCloseDrawer,
    handleBookmarkVisit,
    handleDelete,
    handleTagSubmit,
    handleTagEdit,
    handleTagDelete,
    handleSearchInputChange,
    handleSortBySelectChange,
    handleSortOrderSelectChange,
    handlePaginationChange,
    register,
    errors,
    isSubmitting,
    handleFormSubmit,
    selectedTagIds,
    handleTagIdsChange,
    selectedTagFilterIds,
    handleTagFilterChange,
  } = useDashboardController();

  return (
    <>
      <Stack spacing={3} sx={{ p: 3 }}>
        <DashboardHeader onCreate={handleCreate} />

        <TagPanel
          tags={tags}
          isTagsLoading={isTagsLoading}
          isTagsError={isTagsError}
          tagDraft={tagDraft}
          editingTagId={editingTagId}
          setTagDraft={setTagDraft}
          resetTagForm={resetTagForm}
          handleTagSubmit={handleTagSubmit}
          handleTagEdit={handleTagEdit}
          handleTagDelete={handleTagDelete}
        />

        <BookmarkFilters
          tags={tags}
          searchQuery={searchQuery}
          sortBy={sortBy}
          sortOrder={sortOrder}
          selectedTagFilterIds={selectedTagFilterIds}
          onSearchChange={handleSearchInputChange}
          onSortByChange={handleSortBySelectChange}
          onSortOrderChange={handleSortOrderSelectChange}
          onTagFilterChange={handleTagFilterChange}
        />

        <BookmarkList
          bookmarks={bookmarks}
          isLoading={isLoading}
          isError={isError}
          page={page}
          hasNextPage={hasNextPage}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onVisit={handleBookmarkVisit}
          onPageChange={handlePaginationChange}
        />
      </Stack>

      <BookmarkDrawerForm
        isEditing={isEditing}
        isDrawerOpen={isDrawerOpen}
        isSubmitting={isSubmitting}
        onClose={handleCloseDrawer}
        onSubmit={handleFormSubmit}
        register={register}
        errors={errors}
        tags={tags}
        selectedTagIds={selectedTagIds}
        onTagIdsChange={handleTagIdsChange}
      />
    </>
  );
};

export default Dashboard;
