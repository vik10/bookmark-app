import { Stack } from "@mui/material";
import BookmarkDrawerForm from "./BookmarkDrawerForm";
import BulkBookmarkImportDialog from "./BulkBookmarkImportDialog";
import ShareBookmarkDialog from "./ShareBookmarkDialog";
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
    bulkDelete,
    handleTagSubmit,
    handleTagEdit,
    handleTagDelete,
    handleSearchInputChange,
    handleSortBySelectChange,
    handleSortOrderSelectChange,
    handlePaginationChange,
    register,
    control,
    errors,
    isSubmitting,
    handleFormSubmit,
    selectedTagIds,
    handleTagIdsChange,
    selectedTagFilterIds,
    handleTagFilterChange,
    bulkImport,
    share,
  } = useDashboardController();

  return (
    <>
      <Stack spacing={3} sx={{ p: 3 }}>
        <DashboardHeader onCreate={handleCreate} onImport={bulkImport.open} />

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
          selectedBookmarkIds={bulkDelete.selectedBookmarkIds}
          isBulkDeleting={bulkDelete.isDeleting}
          isBulkDeleteConfirmOpen={bulkDelete.isConfirmOpen}
          bulkDeleteError={bulkDelete.error}
          onShare={share.open}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onVisit={handleBookmarkVisit}
          onPageChange={handlePaginationChange}
          onToggleSelection={bulkDelete.toggleSelection}
          onSelectAllRead={bulkDelete.toggleSelectAllRead}
          onOpenBulkDeleteConfirm={() => bulkDelete.setIsConfirmOpen(true)}
          onCloseBulkDeleteConfirm={() => bulkDelete.setIsConfirmOpen(false)}
          onConfirmBulkDelete={bulkDelete.confirmDelete}
        />
      </Stack>

      <BookmarkDrawerForm
        isEditing={isEditing}
        isDrawerOpen={isDrawerOpen}
        isSubmitting={isSubmitting}
        onClose={handleCloseDrawer}
        onSubmit={handleFormSubmit}
        register={register}
        control={control}
        errors={errors}
        tags={tags}
        selectedTagIds={selectedTagIds}
        onTagIdsChange={handleTagIdsChange}
      />
      <BulkBookmarkImportDialog
        open={bulkImport.isOpen}
        fileName={bulkImport.fileName}
        rows={bulkImport.previewRows}
        validCount={bulkImport.validCount}
        invalidCount={bulkImport.invalidCount}
        fileError={bulkImport.fileError}
        uploadError={bulkImport.uploadError}
        importedCount={bulkImport.importedCount}
        isUploading={bulkImport.isUploading}
        onFileChange={bulkImport.handleFileChange}
        onImport={bulkImport.handleImport}
        onClose={bulkImport.close}
      />
      <ShareBookmarkDialog
        open={share.isOpen}
        email={share.email}
        emailError={share.emailError}
        requestError={share.requestError}
        successMessage={share.successMessage}
        isLoading={share.isLoading}
        onEmailChange={share.setEmail}
        onSubmit={share.submit}
        onClose={share.close}
      />
    </>
  );
};

export default Dashboard;
