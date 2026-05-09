import { servicesData } from '../data/servicesData';
import './Services.css';

export default function Services() {
  const { items } = servicesData;

  return (
    <div className="services-page">
      <section className="section">
        <div className="container">
          <div className="services-grid">
            {items.map((service, index) => (
              <div className="card service-card" key={index}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}