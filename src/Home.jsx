import React from 'react'
import TMovies from './TMovies'
import Ttvseries from './Ttvseries'
import { Link } from 'react-router-dom'
import { useState,useEffect } from 'react'

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [data, setData] = useState({})

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/trending/all/week", {
      method: "GET",
      headers: {
        Authorization: "Bearer " + import.meta.env.VITE_LATEST,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((res) => setData(res));
  }, []);
  console.log("Movie List :", data);
  
  return (
    <>
      <section className="hero-container" id="heroContainer">
    {/* <!-- Slide 1 --> */}
    
    {data.results?.slice(0, 5).map((mov, index) => (
          <div className={`hero-slide ${index === currentSlide ? "active" : ""}`} key={mov.id}>
      <div className="hero-content">
        <span className="tag">HOLLYWOOD TRENDING</span>
        <h1>{mov.title || mov.name}</h1>
        <p>{mov.overview}</p>
          <Link to={mov.title?"/Movielist/"+mov.id:"/Tvlist/"+mov.id}><button className="btn-view-info"><i className="fa-solid fa-circle-info"></i> View Info</button></Link>
      </div>
      <div className="hero-poster">
        <img src={"https://image.tmdb.org/t/p/w500/" + mov.poster_path} alt={mov.title}/>
      </div>
    </div>
    ))}

    {/* <!-- Dots Slider Controls --> */}
    <div className="slider-dots">
      {[0, 1, 2, 3, 4].map((index) => (
    <div key={index} className={`dot ${currentSlide === index ? "active" : ""}`} onClick={() => setCurrentSlide(index)}></div>
  ))}
    </div>
  </section>

  <TMovies/>
  <Ttvseries/>
    </>
  )
}

export default Home
