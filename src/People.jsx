import React from 'react'
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function People() {
  const [gen, setGen] = useState("");
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/person/popular", {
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
        <main className="explore-container">
    <div className="explore-header">
      <div className="header-title-box">
        <h1><i className="fa-solid fa-border-all red-icon"></i> Explore People</h1>
        <p>Browse our complete collection of blockbuster hits</p>
      </div>

      <div className="filter-options">
        <select className="filter-select" value={gen} onChange={(e) => setGen(e.target.value ? Number(e.target.value) : "")}>
          <option value="">Gender</option>
              <option value="1">Female</option>
              <option value="2">Male</option>
        </select>

        <select className="filter-select">
          <option>Latest Release</option>
          <option>Top Rated</option>
          <option>Most Popular</option>
        </select>
      </div>
    </div>

<div className="movie-grid">
          {data.filter((mov) => (gen ? mov.gender && mov.gender===gen : true)).map((mov) => (
            <div className="movie-card" key={mov.id}>
              <Link to="/Avenger">
                <div className="card-img">
                  <img
                    src={"https://image.tmdb.org/t/p/w500/" + mov.profile_path}
                    alt=""
                  />
                </div>
              </Link>
              <div className="card-info">
                <h3>{mov.original_name}</h3>
                <div className="card-meta">
                  <span className="rating">
                    <i className="fa-solid fa-star"></i> {mov.popularity}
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

export default People