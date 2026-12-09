import { ArrowUpRight } from 'lucide-react';
import styles from './ServicesSection.module.css';

interface ServiceItem {
  num: string;
  title: string;
  desc: string;
}

const SERVICES: ServiceItem[] = [
  {
    num: '01',
    title: 'Full-Stack Web Applications',
    desc: 'Responsive React.js, Next.js, and TypeScript interfaces paired with scalable MVC backend architectures.',
  },
  {
    num: '02',
    title: 'RESTful APIs & Databases',
    desc: 'Type-safe Node.js & Express.js services backed by MySQL, Sequelize ORM, MongoDB, and TiDB Cloud.',
  },
  {
    num: '03',
    title: 'Auth, RBAC & API Testing',
    desc: 'JWT authentication, Role-Based Access Control (RBAC), normalized foreign-key schemas, and Postman validation.',
  },
  {
    num: '04',
    title: 'DevOps & Cloud Deployment',
    desc: 'Containerized CI/CD pipelines with Docker, Kubernetes, Jenkins, and cloud hosting on Vercel & TiDB Cloud.',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>CAPABILITIES</span>
          <h2 className={styles.title}>
            SERVICES<span className={styles.dot}>.</span>
          </h2>
        </div>

        <div className={styles.rows}>
          {SERVICES.map((service) => (
            <article key={service.num} className={styles.row}>
              <span className={styles.num}>{service.num}</span>
              <h3 className={styles.rowTitle}>{service.title}</h3>
              <p className={styles.rowDesc}>{service.desc}</p>
              <a
                href="#contact"
                className={styles.arrowBtn}
                aria-label={`Inquire about ${service.title}`}
              >
                <ArrowUpRight size={17} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
