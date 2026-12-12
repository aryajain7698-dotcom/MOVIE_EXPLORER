import React from 'react'
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Ttvseries() {
    const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/trending/tv/week", {
      method: "GET",
      headers: {
        Authorization: "Bearer " + import.meta.env.VITE_LATEST,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((res) => setData(res.results));
  }, []);
  console.log("Movie List :", data);

  return (
    <>
      <main className="main-content">
        <div className="section-header">
          <h2>Trending TV Series</h2>
          <Link to="#" className="view-all">
            View All <i className="fa-solid fa-chevron-right"></i>
          </Link>
        </div>

        <div className="movie-grid">
          {/* {data.filter((mov) => mov.genre_ids && mov.genre_ids.includes(16)).map((mov) => ( */}
            {data.map((mov) => (
            <div className="movie-card" key={mov.id}>
              <Link to={"/Tvlist/"+mov.id}>
                <div className="card-img">
                  <img
                    src={"https://image.tmdb.org/t/p/w500/" + mov.poster_path}
                    alt="Avengers : End Game"
                  />
                </div>
              </Link>
              <div className="card-info">
                <h3>{mov.title}</h3>
                <div className="card-meta">
                  <p>{mov.genre_ids}</p>
                  <span className="rating">
                    <i className="fa-solid fa-star"></i> {mov.vote_average}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  )
}

export default Ttvseries