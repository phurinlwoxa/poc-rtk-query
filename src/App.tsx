// src/App.tsx
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import PostForm from "./components/PostForm";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 pb-10">
        <nav className="bg-indigo-600 p-4 shadow-md">
          <div className="container mx-auto flex justify-between items-center">
            <Link to="/" className="text-white text-2xl font-bold">
              RTK Query Demo
            </Link>
            <div className="space-x-4">
              <Link
                to="/create"
                className="bg-white text-indigo-700 py-2 px-4 rounded-full text-sm font-semibold hover:bg-indigo-100 transition-colors duration-200"
              >
                Create New Post
              </Link>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<PostList />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/create" element={<PostForm mode="create" />} />
          <Route path="/edit-put/:id" element={<PostForm mode="edit-put" />} />
          <Route
            path="/edit-patch/:id"
            element={<PostForm mode="edit-patch" />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
