import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../../services/api';

function PostCreate() {
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    try {
      await createPost(content);
      navigate('/');
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-create">
      <h2>Создать пост</h2>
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
            {loading ? 'Публикация...' : 'Опубликовать'}
          </button>
          <button type="button" onClick={() => navigate('/')}>
            Отмена
          </button>
        </div>
      </form>
    </div>
  );
}

export default PostCreate;