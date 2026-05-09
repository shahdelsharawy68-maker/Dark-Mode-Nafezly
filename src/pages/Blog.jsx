import { blogData } from '../data/blogData';
import './Blog.css';

export default function Blog() {
  const { posts } = blogData;

  return (
    <div className="blog-page">
      <section className="section">
        <div className="container">
          <div className="blog-grid">
            {posts.map((post, index) => (
              <article className="blog-card" key={index}>
                <div className="blog-image">
                  <img src={post.image} alt={post.title} loading="lazy" />
                </div>
                <h3>{post.title}</h3>
                <p>{post.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}