import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>

      {/* ===================================================== */}

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <span className="badge">Starter</span>
          <h1>
            The modern landing page for
            <span> React developer</span>
          </h1>
          <p>The easiest way to build landing pages in seconds.</p>
          <button>Download Now</button>
        </div>
      </section>

      {/* ===================================================== */}

      {/* ARTICLE */}
      <section className="article">
        <h2>
          NextJS Landing Page Template – Production Ready
        </h2>
        <p>
          Have a look at this complete landing page theme
          that makes use of the most recent tools and can
          give you a professional developer experience.
        </p>
        <h3>Features</h3>
        <ul>
          <li>Production-ready</li>
          <li>Minimal code</li>
          <li>SEO-friendly</li>
          <li>MIT License</li>
        </ul>
      </section>

      {/* ===================================================== */}

      {/* CARDS */}
      <section className="cards">

        <div className="card">
          <Image
            src="/images/money.png"
            alt="money"
            width={200}
            height={200}
          />

          <h3>Your title here</h3>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

        <div className="card">
          <Image
            src="/images/trophy.png"
            alt="trophy"
            width={200}
            height={200}
          />

          <h3>Your title here</h3>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

      </section>

      {/* ===================================================== */}

      {/* CTA */}
      <section className="cta">
        <h2>Lorem ipsum dolor sit amet consectetur adipisicing elit.</h2>
        <button>Download</button>
      </section>

      {/* RELATED */}
      <section className="related">
        <h2>Related Deals</h2>
        <div className="grid">
          <div className="deal-card">
            <Image
              src="/images/project1.jpg"
              alt="project"
              width={300}
              height={200}
            />
            <h3>Bootstrap Admin Theme</h3>
          </div>

          <div className="deal-card">
            <Image
              src="/images/project2.jpg"
              alt="project"
              width={300}
              height={200}
            />

            <h3>Figma UI Design System</h3>
          </div>
        </div>
      </section>
    </main>
  );
}