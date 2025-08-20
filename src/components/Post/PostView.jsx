import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPost, deletePost, likePost, unlikePost } from '../../services/api';
import Comments from './Comments';

function PostView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liking, setLiking] = useState(false);

  useEffect(() => {
    loadPost();
  }, [id]);

  const loadPost = async () => {
    try {
      const postData = await getPost(id);
      setPost(postData);
    } catch (error) {
      console.error('Error loading post:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (liking) return;
    
    setLiking(true);
    try {
      if (post.liked) {
        const result = await unlikePost(id);
        setPost({ ...post, ...result });
      } else {
        const result = await likePost(id);
        setPost({ ...post, ...result });
      }
    } catch (error) {
      console.error('Error toggling like:', error);
    } finally {
      setLiking(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Вы уверены, что хотите удалить этот пост?')) {
      try {
        await deletePost(id);
        navigate('/');
      } catch (error) {
        console.error('Error deleting post:', error);
      }
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!post) return <div>Post not found</div>;

  return (
    <div className="post-view">
      <h2>{post.content}</h2>
      <p>Created: {new Date(post.created).toLocaleString()}</p>
      
      <div className="post-actions">
        <button 
          onClick={handleLike} 
          className={`like-btn ${post.liked ? 'liked' : ''}`}
          disabled={liking}
        >
          {liking ? '...' : `❤️ Нравится (${post.likes})`}
        </button>
      </div>
      
      <Comments postId={id} />

      <div className="admin-actions">
        <Link to={`/posts/${id}/edit`} className="edit-btn">
          Изменить
        </Link>
        <button onClick={handleDelete} className="delete-btn">
          Удалить
        </button>
        <button onClick={() => navigate('/')} className="back-btn">
          Назад
        </button>
      </div>
    </div>
  );
}

export default PostView;