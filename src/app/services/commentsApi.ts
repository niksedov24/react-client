import type { Comment } from "../types"
import { api } from "./api"

export const commentsApi = api.injectEndpoints({
  endpoints: builder => ({
    createComment: builder.mutation<Comment, Partial<Comment>>({
      query: commentData => ({
        url: "/comments",
        method: "POST",
        body: commentData,
      }),
    }),
    deleteComment: builder.mutation<undefined, string>({
      query: id => ({
        url: `/comments/${id}`,
        method: "DELETE",
        body: id,
      }),
    }),
  }),
})

export const { useCreateCommentMutation, useDeleteCommentMutation } =
  commentsApi

export const {
  endpoints: { createComment, deleteComment },
} = commentsApi
