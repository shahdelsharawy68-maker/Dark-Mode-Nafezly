import { aboutData } from '../data/aboutData';
import './About.css';

export default function About() {
  const { content } = aboutData;

  return (
    <div className="about-page">
      <section className="section">
        <div className="container grid-2">
          <div>
            <h2>{content.title}</h2>
            {content.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="about-image">
            <img 
              src="https://picsum.photos/id/24/500/400" 
              alt="About us"
              className="about-img"
            />
          </div>
        </div>
      </section>
    </div>
  );
}