import BlogCard from "./BlogCard";

function BlogList({ blogs, onSelect }) {
  return (
    <div className="blog-section">
      <div className="section-header">
        <h1>Featured Blogs</h1>
        <p>Read inspiring blogs and personal experiences.</p>
      </div>

      <div className="blog-layout">
        
        {}
        <div className="featured-blog">
          <div className="featured-content">
            <span className="tag">FEATURED</span>

            <h2>{blogs[0].title}</h2>

            {}
            <p>
              {blogs[0].content.slice(0, 80)}...
            </p>

            <button onClick={() => onSelect(blogs[0])}>
              Read More
            </button>
          </div>
        </div>

        {}
        <div className="blog-list">
          {blogs.slice(1).map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              onSelect={onSelect}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default BlogList;