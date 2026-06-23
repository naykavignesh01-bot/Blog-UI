function BlogDetail({ blog, goBack }) {
  return (
    <div className="detail-page">
      <button className="back-btn" onClick={goBack}>
        ← Back to Blogs
      </button>

      <div className="detail-card">
        <span className="detail-tag">BLOG</span>

        <h1>{blog.title}</h1>

        <p className="detail-author">
          By <strong>{blog.author}</strong>
        </p>

        <p className="detail-content">
          {blog.content}
        </p>
      </div>
    </div>
  );
}

export default BlogDetail;