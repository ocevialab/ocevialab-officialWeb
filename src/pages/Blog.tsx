import { Link } from 'react-router-dom';

const Blog = () => {
  return (
    <div>
      <div className="cs-height_150 cs-height_lg_80"></div>
      <div className="container">
        <h1>Blog</h1>
        <p>Blog page content will be added here...</p>
        <Link to="/">Back to Home</Link>
      </div>
    </div>
  );
};

export default Blog;

