function BlogCard({ blog, onSelect }) {
  return (
    <div className="blog-card" onClick={() => onSelect(blog)}>
      <span className="blog-tag">BLOG</span>

      <h3>{blog.title}</h3>

      <p className="blog-author">
        By {blog.author}
      </p>

      <div className="blog-arrow">→</div>
    </div>
  );
}

export default BlogCard;