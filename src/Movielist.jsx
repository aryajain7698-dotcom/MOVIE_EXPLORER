import React from 'react'
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Movielist() {
  const [gen, setGen] = useState("");
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/discover/movie", {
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
        <h1><i className="fa-solid fa-border-all red-icon"></i> Explore Movies</h1>
        <p>Browse our complete collection of blockbuster hits</p>
      </div>

      <div className="filter-options">
        <select className="filter-select" value={gen} onChange={(e) => setGen(e.target.value ? Number(e.target.value) : "")}>
          <option value="">All Genres</option>
              <option value="28">Action</option>
              <option value="878">Sci-Fi</option>
              <option value="12">Adventure</option>
              <option value="53">Thriller</option>
        </select>

        <select className="filter-select">
          <option>Latest Release</option>
          <option>Top Rated</option>
          <option>Most Popular</option>
        </select>
      </div>
    </div>

<div className="movie-grid">
          {data.filter((mov) => (gen ? mov.genre_ids && mov.genre_ids.includes(gen) : true)).map((mov) => (
            <div className="movie-card" key={mov.id}>
              <Link to={"/Movielist/"+mov.id}>
                <div className="card-img">
                  <img
                    src={"https://image.tmdb.org/t/p/w500/" + mov.poster_path}
                    alt=""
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

    {/* <!-- MOVIE CARDS GRID --> */}
    {/* <div className="movie-grid">
      
      <div className="movie-card">
        <Link to="/Avenger">
        <div className="card-img">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBHuijcDqq1e-2kRx2RbZqHAItrnpksbsA7eK8rTdoow&s=10" alt="Avengers: Endgame"/>
        </div>
        </Link>
        <div className="card-info">
          <div className="card-header-row">
            <h3>Avengers: Endgame</h3>
            <span className="rating-badge"><i className="fa-solid fa-star"></i> 4.8</span>
          </div>
          <p className="card-genre">Sci-Fi, Action</p>
        </div>
      </div>

      <div className="movie-card">
        <Link to="/MortalKombat">
        <div className="card-img">
          <img src="https://m.media-amazon.com/images/M/MV5BNmRmN2I5M2EtNDA1Ny00N2ZmLWE3YWYtMjQ1NTFjY2Q4NWM5XkEyXkFqcGc@._V1_.jpg" alt="Mortal Kombat"/>
        </div>
        </Link>
        <div className="card-info">
          <div className="card-header-row">
            <h3>Mortal Kombat</h3>
            <span className="rating-badge"><i className="fa-solid fa-star"></i> 4.9</span>
          </div>
          <p className="card-genre">Action, Adventure, Fantasy</p>
        </div>
      </div>

      <div className="movie-card">
        <Link to="/Spiderman"><div className="card-img">
          <img src="https://imgs.search.brave.com/fTIdWk-2uhG1OFJG_k3iz1_AFlFNaONnxQ7sWs2NZqY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS50aGVtb3ZpZWRi/Lm9yZy90L3AvdzMw/MF9hbmRfaDQ1MF9m/YWNlL2lQT242RGlu/dVZ5TFkxN1lNOW1L/dVBvZlYwOC5qcGc" alt="Spider-Man"/>
        </div></Link>
        <div className="card-info">
          <div className="card-header-row">
            <h3>Spider Man:Brand New Day</h3>
            <span className="rating-badge"><i className="fa-solid fa-star"></i> 4.7</span>
          </div>
          <p className="card-genre">Action, Superhero</p>
        </div>
      </div>

      <div className="movie-card">
        <Link to="/Chellodivas"><div className="card-img">
          <img src="https://imgs.search.brave.com/PpnMx_CWg1uMC_lZd5d5xMDnczmPhrYrATB7DTYC72c/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3BjaW5lY29ycC5j/b20vbW92aWUvY2ho/ZWxsby1kaXZhcy9j/aGVsbG8tZGl2YXMt/YWJvdXQtcG9zdGVy/cy5qcGc" alt="Chello Divas"/>
        </div></Link>
        <div className="card-info">
          <div className="card-header-row">
            <h3>Chello Divas</h3>
            <span className="rating-badge"><i className="fa-solid fa-star"></i> 4.6</span>
          </div>
          <p className="card-genre">Comedy, Drama</p>
        </div>
      </div>

      <div className="movie-card">
        <Link to="/DDLJ"><div className="card-img">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4Dd9JmjVspdBlxK4trwwKBJf4GBL_9ThvAMrat3KHvg&s=10" alt="DDLJ"/>
        </div></Link>
        <div className="card-info">
          <div className="card-header-row">
            <h3>Dilwale Dulhania Le Jayenge</h3>
            <span className="rating-badge"><i className="fa-solid fa-star"></i> 4.5</span>
          </div>
          <p className="card-genre">Drama, Romance</p>
        </div>
      </div>
    </div>

    <div className="pagination">
      <button className="page-btn">Previous</button>
      <button className="page-btn active">1</button>
      <button className="page-btn">2</button>
      <button className="page-btn">3</button>
      <button className="page-btn">Next</button>
    </div>
  </main> */}
    </>
  )
}

export default Movielist
