'use client';

import { useReducer } from 'react';
import {
  createPostRequest,
  deletePostRequest,
  fetchPostPage,
  updatePostRequest,
} from '@/lib/post-api';
import type { PostPage } from '@/lib/post-contracts';
import { createInitialState, feedReducer, messageFrom } from './post-feed-state';

export function usePostFeed(initialPage: PostPage) {
  const [state, dispatch] = useReducer(feedReducer, initialPage, createInitialState);

  async function refreshFirstPage() {
    try {
      const result = await fetchPostPage(1);
      dispatch({ type: 'refresh-success', result });
    } catch (error) {
      dispatch({ type: 'refresh-error', message: messageFrom(error) });
    }
  }

  async function loadMore() {
    dispatch({ type: 'more-start' });
    try {
      const result = await fetchPostPage(state.page + 1);
      dispatch({ type: 'more-success', result });
    } catch (error) {
      dispatch({ type: 'more-error', message: messageFrom(error) });
    }
  }

  async function createPost(content: string) {
    dispatch({ type: 'create-start' });
    try {
      const { post } = await createPostRequest(content);
      dispatch({ type: 'create-success', post });
      await refreshFirstPage();
      return true;
    } catch (error) {
      dispatch({ type: 'create-error', message: messageFrom(error) });
      return false;
    }
  }

  async function editPost(id: number, content: string) {
    dispatch({ type: 'edit-start', id });
    try {
      const { post } = await updatePostRequest(id, content);
      dispatch({ type: 'edit-success', post });
      await refreshFirstPage();
      return true;
    } catch (error) {
      dispatch({ type: 'edit-error', message: messageFrom(error) });
      return false;
    }
  }

  async function deletePost(id: number) {
    dispatch({ type: 'delete-start', id });
    try {
      await deletePostRequest(id);
      dispatch({ type: 'delete-success', id });
      await refreshFirstPage();
      return true;
    } catch (error) {
      dispatch({ type: 'delete-error', message: messageFrom(error) });
      return false;
    }
  }

  return { ...state, loadMore, refreshFirstPage, createPost, editPost, deletePost };
}
