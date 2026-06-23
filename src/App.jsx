import "./App.css";
import { useState } from "react";
import BlogList from "./components/BlogList";
import BlogDetail from "./components/BlogDetail";

function App() {
  const [blogs] = useState([
    {
      id: 1,
      title: "My Journey Learning React",
      author: "Vignesh",
      content:
        "Learning React was challenging at first. I made mistakes, got stuck many times, and sometimes felt frustrated. But with daily practice and hands-on projects, I gradually gained confidence and turned those challenges into valuable learning experiences.",
    },
    {
      id: 2,
      title: "Why Consistency Matters",
      author: "Mayank",
      content:
        "Most people think success happens overnight, but it’s actually the result of showing up every day. Even small progress counts. When you stay consistent and keep learning, those little efforts eventually turn into big achievements.",
    },
    {
      id: 3,
      title: "Balancing Study and Personal Life",
      author: "Het",
      content:
        "Finding a balance between studies and personal life takes effort. With good time management and consistent planning, it becomes easier to stay focused, reduce stress, and enjoy both learning and personal time.",
    },
  ]);

  const [selectedBlog, setSelectedBlog] = useState(null);

  return (
    <div>
      {selectedBlog ? (
        <BlogDetail
          blog={selectedBlog}
          goBack={() => setSelectedBlog(null)}
        />
      ) : (
        <BlogList
          blogs={blogs}
          onSelect={setSelectedBlog}
        />
      )}
    </div>
  );
}

export default App;