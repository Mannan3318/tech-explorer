import { Link } from "react-router-dom";
import RepoCard from "../components/RepoCard";

function Favorites({ favorites, toggleFavorite }) {
  return (
    <main className="page">
      <header className="page-header">
        <h1>My Favorites</h1>
        <p>Your personal collection of saved repositories.</p>
      </header>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <h2>No favorites yet</h2>

          <p>
            Explore GitHub repositories and save your favorite
            projects here.
          </p>

          <Link to="/explore" className="primary-btn">
            Explore Repositories
          </Link>
        </div>
      ) : (
        <div className="repo-grid">
          {favorites.map((repo) => (
            <RepoCard
              key={repo.id}
              repo={repo}
              isFavorite={true}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default Favorites;