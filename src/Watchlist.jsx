import { useState } from "react";
import { Link } from "react-router-dom";

function Watchlist() {
  // Load watchlist synchronously on initial render
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem("movieexplorer_watchlist");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse watchlist", e);
        return [];
      }
    }
    return [];
  });

  // Explicitly write to localStorage ONLY when a user removes an item
  const removeFromWatchlist = (id) => {
    const updatedList = watchlist.filter((item) => item.id !== id);
    setWatchlist(updatedList);
    localStorage.setItem("movieexplorer_watchlist", JSON.stringify(updatedList));
  };

  return (
    <section className="container-fluid px-4 py-5">
      {/* HEADER & ACTIONS */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-3">
        <div>
          <h2 className="h3 fw-bold mb-1">
            <i className="fa-solid fa-bookmark text-theme me-2"></i> My Watchlist
          </h2>
          <p className="text-secondary small mb-0">
            Track and manage your favorite movies and TV shows
          </p>
        </div>
      </div>

      {/* WATCHLIST GRID */}
      {watchlist.length === 0 ? (
        <div className="text-center py-5 bg-card border border-dark rounded-4 mt-4">
          <i className="fa-solid fa-box-open fs-1 text-secondary mb-3"></i>
          <h4 className="fw-bold text-light">Your watchlist is empty</h4>
          <p className="text-secondary mb-4">
            Start exploring to add movies and TV shows to your list!
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Link
              to="/movies"
              className="btn btn-theme px-4 py-2 rounded-pill fw-semibold shadow-glow"
              onClick={() => window.scrollTo(0, 0)}
            >
              Explore Movies
            </Link>
            <Link
              to="/tvshows"
              className="btn btn-theme px-4 py-2 rounded-pill fw-semibold shadow-glow"
              onClick={() => window.scrollTo(0, 0)}
            >
              Explore TV Shows
            </Link>
          </div>
        </div>
      ) : (
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 row-cols-xl-6 g-4">
          {watchlist.map((item) => (
            <div className="col" key={item.id}>
              {/* Perfectly matched with Movies.jsx layout */}
              <div className="movie-card position-relative rounded-4 overflow-hidden bg-card h-100">
                <div className="card-img-wrapper position-relative">
                  <img
                    src={`https://image.tmdb.org/t/p/w342/${item.poster_path}`}
                    className="card-img-top"
                    alt={item.title || item.name}
                  />
                  {/* Remove Button */}
                  <div className="position-absolute top-0 end-0 m-2 z-3">
                    <button
                      className="btn btn-dark btn-sm rounded-circle border border-secondary bg-opacity-75 shadow-none"
                      onClick={() => removeFromWatchlist(item.id)}
                      title="Remove from Watchlist"
                    >
                      <i className="fa-solid fa-xmark"></i>
                    </button>
                  </div>
                  {/* Hover Overlay */}
                  <div className="card-hover-overlay d-flex align-items-center justify-content-center">
                    <Link
                      to={`/${
                        item.media_type === "tv" ? "Tvlist" : "Movielist"
                      }/${item.id}`}
                      className="play-btn"
                      onClick={() => window.scrollTo(0, 0)}
                    >
                      <i className="fa-solid fa-play"></i>
                    </Link>
                  </div>
                </div>
                
                {/* Details */}
                <div className="p-3">
                  <div className="d-flex justify-content-between align-items-start mb-1">
                    <h5 className="fw-bold mb-0 text-truncate me-2 fs-6">
                        {item.title || item.name}
                    </h5>
                    <span className="badge bg-dark border border-secondary text-warning">
                      <i className="fa-solid fa-star"></i>{" "}
                      {item.vote_average?.toFixed(1)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Watchlist;