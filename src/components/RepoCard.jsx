function RepoCard({ repo, isFavorite, toggleFavorite }) {
  return (
    <article className="repo-card">
      <div className="repo-header">
        <img
          src={repo.owner.avatar_url}
          alt={repo.owner.login}
          className="avatar"
        />

        <div>
          <h3>{repo.name}</h3>
          <p>{repo.owner.login}</p>
        </div>
      </div>

      <p className="repo-description">
        {repo.description || "No description available."}
      </p>

      <div className="repo-stats">
        <span>⭐ {repo.stargazers_count.toLocaleString()}</span>
        <span>⑂ {repo.forks_count.toLocaleString()}</span>
        <span>{repo.language || "Unknown"}</span>
      </div>

      <div className="repo-actions">
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="view-btn"
        >
          View Repository
        </a>

        <button
          className={`favorite-btn ${isFavorite ? "saved" : ""}`}
          onClick={() => toggleFavorite(repo)}
          aria-pressed={isFavorite}
        >
          {isFavorite ? "♥ Saved" : "♡ Save"}
        </button>
      </div>
    </article>
  );
}

export default RepoCard;