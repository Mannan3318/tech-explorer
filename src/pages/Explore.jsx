import { useState, useEffect } from "react";
import RepoCard from "../components/RepoCard";

function Explore({ favorites, toggleFavorite }) {
  const [repos, setRepos] = useState([]);
  const [search, setSearch] = useState("react");
  const [query, setQuery] = useState("react");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRepos() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=12`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch repositories. Try again later.");
        }

        const data = await response.json();
        setRepos(data.items);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchRepos();

    return () => controller.abort();
  }, [query]);

  function handleSearch(e) {
    e.preventDefault();

    if (search.trim()) {
      setQuery(search.trim());
    }
  }

  return (
    <main className="page">
      <header className="page-header">
        <h1>Explore Repositories</h1>
        <p>Discover popular projects from GitHub.</p>
      </header>

      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search repositories..."
          aria-label="Search repositories"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit">Search</button>
      </form>

      {loading && <p className="status">Loading repositories...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && repos.length === 0 && (
        <p className="status">No repositories found.</p>
      )}

      {!loading && !error && (
        <div className="repo-grid">
          {repos.map((repo) => (
            <RepoCard
              key={repo.id}
              repo={repo}
              isFavorite={favorites.some(
                (item) => item.id === repo.id
              )}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default Explore;