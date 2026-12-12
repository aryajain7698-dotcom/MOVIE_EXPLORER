import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from "react-router-dom";

function Tvpage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [data, setData] = useState({});
    const [credit, setCredit] = useState({});
    const [review, setReview] = useState({});
    const [selectedSeason, setSelectedSeason] = useState(1);
    const [seasonData, setSeasonData] = useState({});

    const apiUrl = "https://api.themoviedb.org/3/tv/" + id;

    useEffect(() => {
        fetch(apiUrl, { 
            method: "GET",
            headers: {
              Authorization: "Bearer " + import.meta.env.VITE_LATEST,
              "Content-Type": "application/json",
            },
        })
        .then((res) => res.json())
        .then((res) => {
            setData(res);
            if (res.seasons && res.seasons.length > 0) {
                const firstSeason = res.seasons.find(s => s.season_number > 0) || res.seasons[0];
                setSelectedSeason(firstSeason.season_number);
            }
        });
    }, [apiUrl]);

    useEffect(() => {
        fetch("https://api.themoviedb.org/3/tv/" + id + "/credits", { 
            method: "GET",
            headers: {
              Authorization: "Bearer " + import.meta.env.VITE_LATEST,
              "Content-Type": "application/json",
            },
        })
        .then((res) => res.json())
        .then((res) => setCredit(res));
    }, [id]);

    useEffect(() => {
        if (!id || !selectedSeason) return;
        fetch(`https://api.themoviedb.org/3/tv/${id}/season/${selectedSeason}`, {
            method: "GET",
            headers: {
              Authorization: "Bearer " + import.meta.env.VITE_LATEST,
              "Content-Type": "application/json",
            },
        })
        .then((res) => res.json())
        .then((res) => setSeasonData(res));
    }, [id, selectedSeason]);

    useEffect(() => {
        fetch("https://api.themoviedb.org/3/tv/" + id + "/reviews", { 
            method: "GET",
            headers: {
              Authorization: "Bearer " + import.meta.env.VITE_LATEST,
              "Content-Type": "application/json",
            },
        })
        .then((res) => res.json())
        .then((res) => setReview(res));
    }, [id]);
    
  return (
    <>
      <main className="container">
        {/* <!-- Hero Details Section --> */}
        <section className="hero-details">
          <div className="poster-box">
            <img src={"https://image.tmdb.org/t/p/w500/" + data.poster_path} alt={data.name} />
          </div>

          <div className="details-box">
            <h1 className="movie-title">{data.name}</h1>
            
            <div className="meta-pills">
              <span className="rating-badge"><i className="fa-solid fa-star red-icon"></i> {data.vote_average?.toFixed(1)}</span>
              <span>•</span>
              <span>{data.first_air_date?.split("-")[0]}</span>
              <span>•</span>
              <span className="status-highlight">{data.number_of_seasons} Seasons ({data.number_of_episodes} Episodes)</span>
              <span>•</span>
              <span className="badge-tag">{data.genres?.map((genre) => genre.name).join(", ")}</span>
            </div>

            <h3 className="overview-title">Overview</h3>
            <p className="overview-plot">
              {data.overview}
            </p>

            <div className="crew-info">
              <div className="crew-item">
                <h4>Creators</h4>
                <p>{data.created_by?.length > 0 ? data.created_by.map((c) => c.name).join(", ") : "Not Available"}</p>
              </div>
              <div className="crew-item">
                <h4>Network</h4>
                <p>{data.networks?.map((n) => n.name).join(", ")}</p>
              </div>
            </div>

            <div className="action-buttons">
              <button className="btn-trailer"><i className="fa-solid fa-play"></i> Start Watching</button>
              <button className="btn-watchlist-add"><i className="fa-solid fa-plus"></i> Watchlist</button>
            </div>
          </div>
        </section>

        {/* <!-- Two Column Layout: Top Cast & Series Details --> */}
        <div className="two-column-layout">
          {/* <!-- Left: Top Cast Avatars (Restricted to Top 10 Acting) --> */}
          <div className="left-col">
            <h2 className="section-title"><i className="fa-solid fa-users red-icon"></i> Top Cast</h2>
            <div className="cast-list">
              {credit.cast
                ?.filter((person) => person.known_for_department === "Acting")
                .slice(0, 10)
                .map((person) => (
                  <div className="cast-card" key={person.cast_id || person.id}>
                    <div className="avatar-circle">
                      {person.profile_path ? (
                        <img 
                          src={"https://image.tmdb.org/t/p/w200/" + person.profile_path} 
                          alt={person.name} 
                          style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} 
                        />
                      ) : (
                        person.name.split(" ").map((n) => n[0]).join("")
                      )}
                    </div>
                    <h5>{person.name}</h5>
                    <p>{person.character}</p>
                  </div>
                ))}
            </div>
          </div>

          {/* <!-- Right: Series Details Sidebar Box --> */}
          <div className="right-col">
            <div className="details-card">
              <h3>Series Info</h3>
              <div className="detail-item">
                <label>Status</label>
                <span className="status-highlight">{data.status}</span>
              </div>
              <div className="detail-item">
                <label>Original Language</label>
                <span>{data.original_language?.toUpperCase()}</span>
              </div>
              <div className="detail-item">
                <label>Total Seasons</label>
                <span>{data.number_of_seasons}</span>
              </div>
              <div className="detail-item">
                <label>Total Episodes</label>
                <span>{data.number_of_episodes}</span>
              </div>
              <div className="detail-item">
                <label>Production Companies</label>
                <span>{data.production_companies?.map((comp) => comp.name).join(", ")}</span>
              </div>
            </div>
          </div>
        </div>

        {/* <!-- Episodes Section --> */}
        <section style={{ marginBottom: "50px" }}>
          <div className="explore-header" style={{ marginBottom: "20px" }}>
            <div className="header-title-box">
              <h2 className="section-title" style={{ margin: 0 }}>
                <i className="fa-solid fa-tv red-icon"></i> Episodes
              </h2>
            </div>
            {/* Season Selector Dropdown */}
            <div className="filter-options">
              <select 
                className="filter-select"
                value={selectedSeason}
                onChange={(e) => setSelectedSeason(Number(e.target.value))}
              >
                {data.seasons?.map((season) => (
                  <option key={season.id} value={season.season_number}>
                    {season.name} ({season.episode_count} Eps)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Episode Cards List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {seasonData.episodes?.map((episode) => (
              <div 
                key={episode.id} 
                style={{ 
                  display: "flex", 
                  gap: "16px", 
                  backgroundColor: "#12151c", 
                  border: "1px solid #1f2430", 
                  borderRadius: "12px", 
                  padding: "14px", 
                  alignItems: "center" 
                }}
              >
                <div style={{ width: "160px", height: "90px", flexShrink: "0", borderRadius: "8px", overflow: "hidden", backgroundColor: "#1a1e29" }}>
                  {episode.still_path ? (
                    <img 
                      src={"https://image.tmdb.org/t/p/w500" + episode.still_path} 
                      alt={episode.name} 
                      style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                    />
                  ) : (
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "#7d8597", fontSize: "12px" }}>
                      No Preview
                    </div>
                  )}
                </div>
                <div style={{ flex: "1" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                    <h4 style={{ fontSize: "15px", fontWeight: "600", color: "#fff" }}>
                      {episode.episode_number}. {episode.name}
                    </h4>
                    <span style={{ fontSize: "12px", color: "#7d8597" }}>
                      {episode.runtime ? `${episode.runtime} min` : ""}
                    </span>
                  </div>
                  <p style={{ fontSize: "13px", color: "#a0a5b5", lineHeight: "1.4", display: "-webkit-box", WebkitLineClamp: "2", WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {episode.overview || "No overview available for this episode."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* <!-- User Reviews Section --> */}
        <section>
          <h2 className="section-title"><i className="fa-solid fa-comments red-icon"></i> User Reviews</h2>
          <div className="reviews-grid">
            {review.results?.map((rev) => {
              let avatarSrc = "";
              
              if (rev.author_details?.avatar_path === null) {
                avatarSrc = "https://placehold.co/50x50/16181f/ffffff?text=" + (rev.author ? rev.author.charAt(0).toUpperCase() : "A");
              } else {
                avatarSrc = "https://image.tmdb.org/t/p/w500" + rev.author_details.avatar_path;
              }

              return (
                <div className="review-card" key={rev.id}>
                  <div className="review-avatar" style={{ width: "50px", height: "50px", borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
                    <img src={avatarSrc} alt={rev.author} style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                    />
                  </div>
                  <div className="review-content">
                    <h4>{rev.author}</h4>
                    <div className="review-stars">
                      <i className="fa-solid fa-star">
                        {" "+rev.author_details.rating}
                        </i>
                    </div>
                    <p>{rev.content}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
}

export default Tvpage;