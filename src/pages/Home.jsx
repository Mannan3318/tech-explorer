import { Link } from "react-router-dom";

function Home({ favoritesCount }) {
  return (
    <main className="home-page">
      <section className="hero">
        <span className="hero-tag">DISCOVER. LEARN. BUILD.</span>

        <h1>
          Explore the world of
          <span> open source.</span>
        </h1>

        <p>
          Discover popular GitHub repositories, explore new
          technologies and save your favorite projects.
        </p>

        <div className="hero-actions">
          <Link to="/explore" className="primary-btn">
            Explore Repositories
          </Link>

          <Link to="/favorites" className="secondary-btn">
            My Favorites
          </Link>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <h2>01</h2>
          <h3>Discover</h3>
          <p>Explore real open-source projects.</p>
        </div>

        <div className="stat-card">
          <h2>02</h2>
          <h3>Learn</h3>
          <p>Discover new programming technologies.</p>
        </div>

        <div className="stat-card">
          <h2>{favoritesCount}</h2>
          <h3>Favorites</h3>
          <p>Repositories saved to your collection.</p>
        </div>
      </section>
    </main>
  );
}

export default Home;