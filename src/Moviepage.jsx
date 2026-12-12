import React from 'react'
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function Moviepage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [data, setData] = useState({});
    const [credit, setCredit] = useState({});
    const [review, setReview] = useState({});
    const [video, setVideo] = useState({});
    const apiUrl = "https://api.themoviedb.org/3/movie/" + id;

    useEffect(() => {
    fetch(apiUrl, { 
    method: "GET",
    headers: {
      Authorization: "Bearer " + import.meta.env.VITE_LATEST,
      "Content-Type": "application/json",
    },
    })
    .then((res) => res.json())
    .then((res) => setData(res));
    }, []);
    useEffect(() => {
    fetch("https://api.themoviedb.org/3/movie/"+id+"/credits", { 
    method: "GET",
    headers: {
      Authorization: "Bearer " + import.meta.env.VITE_LATEST,
      "Content-Type": "application/json",
    },
    })
    .then((res) => res.json())
    .then((res) => setCredit(res));
    }, []);

    useEffect(() => {
        fetch("https://api.themoviedb.org/3/movie/" + id + "/reviews", { 
            method: "GET",
            headers: {
              Authorization: "Bearer " + import.meta.env.VITE_LATEST,
              "Content-Type": "application/json",
            },
        })
        .then((res) => res.json())
        .then((res) => setReview(res));
    }, [id]);
    useEffect(() => {
        fetch("https://api.themoviedb.org/3/movie/" + id + "/videos", { 
            method: "GET",
            headers: {
              Authorization: "Bearer " + import.meta.env.VITE_LATEST,
              "Content-Type": "application/json",
            },
        })
        .then((res) => res.json())
        .then((res) => setVideo(res));
    }, [id]);

    const trailer=video?.results?.find((v)=>(v.type=="Trailer" && v.site=="YouTube"))

  return (
  <>
    <main className="container">

    <section className="hero-details">
      <div className="poster-box">
        <img src={"https://image.tmdb.org/t/p/w500/" + data.poster_path} alt={data.original_title}/>
      </div>

      <div className="details-box">
        <h1 className="movie-title">{data.title}</h1>
        
        <div className="meta-pills">
          <span className="rating-badge"><i className="fa-solid fa-star red-icon"></i>{data.vote_average}</span>
          <span>•</span>
          <span>{data.release_date}</span>
          <span>•</span>
          <span>{data.runtime}min</span>
          <span>•</span>
          <span className="badge-tag">{data.genres?.map((genre) => genre.name).join(", ")}</span>
        </div>

        <h3 className="overview-title">Overview</h3>
        <p className="overview-plot">
          {data.overview}
        </p>

        <div className="crew-info">
          <div className="crew-item">
            <h4>Directors</h4>
            <p>{credit.crew?.filter((person) => person.job === "Director").map((person) => person.name).join(", ")}</p>
          </div>
          <div className="crew-item">
            <h4>Writers</h4>
            <p>{credit.crew?.filter((person) => person.job === "Writer").map((person) => person.name).join(", ")}</p>
          </div>
          <div className="crew-item">
            <h4>Language</h4>
            <p>{data.spoken_languages?.map((spoken_languages) => spoken_languages.name).join(", ")}</p>
          </div>
        </div>

        <div className="action-buttons">
              <a href={trailer?"https://www.youtube.com/watch?v="+trailer.key:"#"}>
                <button className="btn-trailer">
                  <i className="fa-solid fa-play"></i> Watch Trailer
                </button>
              </a>

             <button
                  className="btn-watchlist-add"
                  onClick={() => {
                    const saved = JSON.parse(
                      localStorage.getItem("movieexplorer_watchlist") || "[]",
                    );
                    if (!saved.some((item) => item.id === data.id)) {
                      const newItem = {
                        ...data,
                        media_type: "movie",
                        status: "Plan to Watch",
                        personalRating: 0,
                      };
                      localStorage.setItem(
                        "movieexplorer_watchlist",
                        JSON.stringify([...saved, newItem]),
                      );
                      alert("Added to Watchlist!");
                    } else {
                      alert("Already in your Watchlist!");
                    }
                  }}
                >
                  <i className="fa-solid fa-plus"></i> Add to Watchlist
                </button>
        </div>
      </div>
    </section>

    {/* <!-- Two Column Layout: Top Cast & Details --> */}
    <div className="two-column-layout">
      {/* <!-- Left: Top Cast Avatars --> */}
      <div className="left-col">
        <h2 className="section-title"><i className="fa-solid fa-users red-icon"></i> Top Cast</h2>
        <div className="cast-list">
          {credit.cast
            ?.filter((person) => person.known_for_department === "Acting")
            .slice(0, 20)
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

      {/* <!-- Right: Movie Details Box --> */}
      <div className="right-col">
        <div className="details-card">
          <h3>Movie Details</h3>
          <div className="detail-item">
            <label>Status</label>
            <span className="status-highlight">{data.status}</span>
          </div>
          <div className="detail-item">
            <label>Release Date</label>
            <span>{data.release_date}</span>
          </div>
          <div className="detail-item">
            <label>Budget</label>
            <span>${data.budget}</span>
          </div>
          <div className="detail-item">
            <label>Franchise</label>
            <span>Marvel Cinematic Universe</span>
          </div>
          <div className="detail-item">
            <label>Production</label>
            <span>{data.production_companies?.map((production_companies) => production_companies.name).join(", ")}</span>
          </div>
        </div>
      </div>
    </div>

    {/* <!-- User Reviews Section --> */}
      <section>
          <h2 className="section-title"><i className="fa-solid fa-comments red-icon"></i> User Reviews</h2>
          <div className="reviews-grid">
            {review.results?.length > 0 ? (
              review.results.map((rev) => {
                let avatarSrc = "https://placehold.co/50x50/16181f/ffffff?text=" + (rev.author ? rev.author.charAt(0).toUpperCase() : "A");
                
                if (rev.author_details?.avatar_path) {
                  if (rev.author_details.avatar_path.startsWith("/http")) {
                    avatarSrc = rev.author_details.avatar_path.substring(1);
                  } else {
                    avatarSrc = "https://image.tmdb.org/t/p/w500" + rev.author_details.avatar_path;
                  }
                }

                return (
                  <div className="review-card" key={rev.id}>
                    <div className="review-avatar" style={{ width: "50px", height: "50px", borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
                      <img 
                        src={avatarSrc} 
                        alt={rev.author} 
                        style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                      />
                    </div>
                    <div className="review-content">
                      <h4>{rev.author}</h4>
                      <div className="review-stars">
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                      </div>
                      <p>{rev.content}</p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p style={{ color: "#a0a5b5", fontSize: "14px" }}>No reviews available for this Movie yet.</p>
            )}
          </div>
        </section>
    </main>
  </>
  )
}

export default Moviepage