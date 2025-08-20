const API_BASE = 'http://localhost:3000';

export const getPosts = async () => {
  const response = await fetch(`${API_BASE}/posts`);
  if (!response.ok) throw new Error('Failed to fetch posts');
  return response.json();
};

export const getPost = async (id) => {
  const response = await fetch(`${API_BASE}/posts/${id}`);
  if (!response.ok) throw new Error('Failed to fetch post');
  const data = await response.json();
  return data.post;
};

export const createPost = async (content) => {
  const response = await fetch(`${API_BASE}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: 0, content })
  });
  if (!response.ok) throw new Error('Failed to create post');
};

export const updatePost = async (id, content) => {
  const response = await fetch(`${API_BASE}/posts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: Number(id), content })
  });
  if (!response.ok) throw new Error('Failed to update post');
};

export const deletePost = async (id) => {
  const response = await fetch(`${API_BASE}/posts/${id}`, {
    method: 'DELETE'
  });
  if (!response.ok) throw new Error('Failed to delete post');
};

export const likePost = async (id) => {
  const response = await fetch(`${API_BASE}/posts/${id}/like`, {
    method: 'POST'
  });
  if (!response.ok) throw new Error('Failed to like post');
  return response.json();
};

export const unlikePost = async (id) => {
  const response = await fetch(`${API_BASE}/posts/${id}/like`, {
    method: 'DELETE'
  });
  if (!response.ok) throw new Error('Failed to unlike post');
  return response.json();
};

export const getComments = async (id) => {
  const response = await fetch(`${API_BASE}/posts/${id}/comments`);
  if (!response.ok) throw new Error('Failed to fetch comments');
  return response.json();
};

export const addComment = async (id, content) => {
  const response = await fetch(`${API_BASE}/posts/${id}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content })
  });
  if (!response.ok) throw new Error('Failed to add comment');
  return response.json();
};

export const deleteComment = async (postId, commentId) => {
  const response = await fetch(`${API_BASE}/posts/${postId}/comments/${commentId}`, {
    method: 'DELETE'
  });
  if (!response.ok) throw new Error('Failed to delete comment');
};