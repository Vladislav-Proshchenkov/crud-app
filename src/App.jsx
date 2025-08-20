import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import PostsList from './components/Post/PostsList';
import PostView from './components/Post/PostView';
import PostCreate from './components/Post/PostCreate';
import PostEdit from './components/Post/PostEdit';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<PostsList />} />
          <Route path="/posts/new" element={<PostCreate />} />
          <Route path="/posts/:id" element={<PostView />} />
          <Route path="/posts/:id/edit" element={<PostEdit />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;