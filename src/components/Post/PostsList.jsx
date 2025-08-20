import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../../services/api';

function PostsList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const data = await getPosts();
      setPosts(data);
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <Link to="/posts/new" className="create-post-btn">
        Создать пост
      </Link>
      {posts.map(post => (
        <div key={post.id} className="post-card">
          <Link to={`/posts/${post.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <h3>{post.content}</h3>
            <div className="post-meta">
              <span>❤️ {post.likes}</span>
              <span>💬 {post.comments?.length || 0}</span>
              <span>Created: {new Date(post.created).toLocaleString()}</span>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default PostsList;