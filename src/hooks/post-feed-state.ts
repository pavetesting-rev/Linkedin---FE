import type { Post, PostPage } from '@/lib/post-contracts';

export type FeedState = {
  posts: Post[];
  page: number;
  total: number;
  loadingMore: boolean;
  loadError: string;
  creating: boolean;
  createError: string;
  editingPostId: number | null;
  editError: string;
  deletingPostId: number | null;
  deleteError: string;
};

export type FeedAction =
  | { type: 'more-start' }
  | { type: 'more-success'; result: PostPage }
  | { type: 'more-error'; message: string }
  | { type: 'create-start' }
  | { type: 'create-success'; post: Post }
  | { type: 'create-error'; message: string }
  | { type: 'edit-start'; id: number }
  | { type: 'edit-success'; post: Post }
  | { type: 'edit-error'; message: string }
  | { type: 'delete-start'; id: number }
  | { type: 'delete-success'; id: number }
  | { type: 'delete-error'; message: string }
  | { type: 'refresh-success'; result: PostPage }
  | { type: 'refresh-error'; message: string };

export function createInitialState(page: PostPage): FeedState {
  return {
    ...page,
    loadingMore: false,
    loadError: '',
    creating: false,
    createError: '',
    editingPostId: null,
    editError: '',
    deletingPostId: null,
    deleteError: '',
  };
}

export function feedReducer(state: FeedState, action: FeedAction): FeedState {
  switch (action.type) {
    case 'more-start':
      return { ...state, loadingMore: true, loadError: '' };
    case 'more-success': {
      const loadedPostIds = new Set(state.posts.map((post) => post.id));
      const newPosts = action.result.posts.filter((post) => !loadedPostIds.has(post.id));
      return {
        ...state,
        posts: [...state.posts, ...newPosts],
        page: action.result.page,
        total: action.result.total,
        loadingMore: false,
      };
    }
    case 'more-error':
      return { ...state, loadingMore: false, loadError: action.message };
    case 'create-start':
      return { ...state, creating: true, createError: '' };
    case 'create-success':
      return {
        ...state,
        posts: [action.post, ...state.posts],
        total: state.total + 1,
        creating: false,
      };
    case 'create-error':
      return { ...state, creating: false, createError: action.message };
    case 'edit-start':
      return { ...state, editingPostId: action.id, editError: '' };
    case 'edit-success':
      return {
        ...state,
        posts: state.posts.map((post) => (post.id === action.post.id ? action.post : post)),
        editingPostId: null,
      };
    case 'edit-error':
      return { ...state, editingPostId: null, editError: action.message };
    case 'delete-start':
      return { ...state, deletingPostId: action.id, deleteError: '' };
    case 'delete-success':
      return {
        ...state,
        posts: state.posts.filter((post) => post.id !== action.id),
        total: Math.max(0, state.total - 1),
        deletingPostId: null,
      };
    case 'delete-error':
      return { ...state, deletingPostId: null, deleteError: action.message };
    case 'refresh-success':
      return { ...state, ...action.result, loadError: '' };
    case 'refresh-error':
      return { ...state, loadError: action.message };
  }
}

export function messageFrom(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.';
}
