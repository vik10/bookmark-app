import { api } from "./api";

export type Tag = {
  id: number;
  name: string;
  user_id?: number;
  created_at?: string;
};

type TagListResponse = {
  data: Tag[];
};

export const tagApi = api.injectEndpoints({
  endpoints: (builder) => ({
    createTag: builder.mutation<
      { message: string; data: { id: number } },
      { name: string }
    >({
      query: (data) => ({
        url: "/tags",
        method: "POST",
        data,
      }),
      invalidatesTags: ["Tags"],
    }),
    updateTag: builder.mutation<{ data: Tag }, { id: number; name: string }>({
      query: ({ id, name }) => ({
        url: `/tags/${id}`,
        method: "PUT",
        data: { name },
      }),
      invalidatesTags: ["Tags"],
    }),
    deleteTag: builder.mutation<void, number>({
      query: (id) => ({
        url: `/tags/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Tags"],
    }),
    getTags: builder.query<TagListResponse, void>({
      query: () => ({
        url: "/tags",
        method: "GET",
      }),
      providesTags: ["Tags"],
    }),
  }),
});

export const {
  useCreateTagMutation,
  useUpdateTagMutation,
  useDeleteTagMutation,
  useGetTagsQuery,
} = tagApi;
