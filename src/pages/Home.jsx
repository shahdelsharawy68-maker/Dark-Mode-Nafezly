import { homeData } from '../data/homeData';
import './Home.css';

export default function Home({ onNavigate }) {
  const { hero, features } = homeData;

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container hero-content">
          <h1>{hero.title}</h1>
          <p>{hero.description}</p>
          <button className="btn btn-primary" onClick={() => onNavigate(hero.buttonLink)}>
            {hero.buttonText}
          </button>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>{features.title}</h2>
            <p>{features.subtitle}</p>
          </div>
          <div className="grid-3">
            {features.items.map((feature, index) => (
              <div className="card" key={index}>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}