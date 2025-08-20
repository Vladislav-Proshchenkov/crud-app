import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPost, updatePost } from '../../services/api';

function PostEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [post, setPost] = useState(null);

  useEffect(() => {
    loadPost();
  }, [id]);

  const loadPost = async () => {
    try {
      const postData = await getPost(id);
      setPost(postData);
      setContent(postData.content);
    } catch (error) {
      console.error('Error loading post:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    try {
      await updatePost(id, content);
      navigate(`/posts/${id}`);
    } catch (error) {
      console.error('Error updating post:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!post) return <div>Loading...</div>;

  return (
    <div className="post-edit">
      <h2>Редактировать публикацию</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Напишите что-нибудь..."
          rows="4"
          required
        />
        <div className="actions">
          <button type="submit" disabled={loading}>
            {loading ? 'Сохранение...' : 'Сохранить'}
          </button>
          <button type="button" onClick={() => navigate(`/posts/${id}`)}>
            Отмена
          </button>
        </div>
      </form>
    </div>
  );
}

export default PostEdit;