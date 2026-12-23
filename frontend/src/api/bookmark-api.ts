import { api } from "./api";
import type { CreateBookmarkType, QueryParamsType } from "../../../shared";

export type Bookmark = {
  id: number;
  title: string;
  url: string;
  description?: string | null;
  priority: "high" | "medium" | "low";
  created_at?: string;
  user_id?: number;
  is_read?: boolean | null;
  is_owner: boolean;
  owner?: { name: string; email: string } | null;
  tags: { id: number; name: string }[];
};

type BookmarkListResponse = {
  data: Bookmark[];
};

type BookmarkQueryParams = Omit<Partial<QueryParamsType>, "tags"> & {
  tags?: number[] | string;
};

export const bookmarkApi = api.injectEndpoints({
  endpoints: (builder) => ({
    createBookmark: builder.mutation<
      { data: { id: number } },
      CreateBookmarkType
    >({
      query: (data) => ({
        url: "/bookmarks",
        method: "POST",
        data,
      }),
      invalidatesTags: ["Bookmarks"],
    }),
    createBulkBookmarks: builder.mutation<
      { data: { id: number }[] },
      { bookmarks: CreateBookmarkType[] }
    >({
      query: (data) => ({
        url: "/bookmarks/bulk",
        method: "POST",
        data,
      }),
      invalidatesTags: ["Bookmarks"],
    }),
    shareBookmark: builder.mutation<
      { message: string },
      { id: number; email: string }
    >({
      query: ({ id, email }) => ({
        url: `/bookmarks/${id}/share`,
        method: "POST",
        data: { email },
      }),
      invalidatesTags: ["Bookmarks"],
    }),
    updateBookmark: builder.mutation<
      { data: Bookmark },
      { id: number; data: CreateBookmarkType }
    >({
      query: ({ id, data }) => ({
        url: `/bookmarks/${id}`,
        method: "PUT",
        data,
      }),
      invalidatesTags: ["Bookmarks"],
    }),
    markBookmarkAsRead: builder.mutation<{ data: Bookmark }, number>({
      query: (id) => ({
        url: `/bookmarks/${id}/read`,
        method: "PUT",
      }),
      invalidatesTags: ["Bookmarks"],
    }),
    deleteBookmark: builder.mutation<void, number>({
      query: (id) => ({
        url: `/bookmarks/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Bookmarks"],
    }),
    deleteBulkReadBookmarks: builder.mutation<
      { data: number[] },
      { bookmarkIds: number[] }
    >({
      query: (data) => ({
        url: "/bookmarks/bulk",
        method: "DELETE",
        data,
      }),
      invalidatesTags: ["Bookmarks"],
    }),
    getBookmarks: builder.query<BookmarkListResponse, BookmarkQueryParams>({
      query: (params = {}) => ({
        url: "/bookmarks",
        method: "GET",
        params,
      }),
      providesTags: ["Bookmarks"],
    }),
  }),
});

export const {
  useCreateBookmarkMutation,
  useCreateBulkBookmarksMutation,
  useShareBookmarkMutation,
  useUpdateBookmarkMutation,
  useMarkBookmarkAsReadMutation,
  useDeleteBookmarkMutation,
  useDeleteBulkReadBookmarksMutation,
  useGetBookmarksQuery,
} = bookmarkApi;
