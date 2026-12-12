import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-col">
            <div className="logo">
              <i className="fa-solid fa-film red-icon"></i> MOVIEEXPLORER
            </div>
            <p>
              Discover millions of movies, TV shows, and anime. Built for
              cinephiles around the globe.
            </p>
            <p className="location">
              <i className="fa-solid fa-location-dot red-icon"></i> Darshan
              University, Rajkot, Gujarat
            </p>
            <div className="social-links">
              <a href="#">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="#">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#">
                <i className="fa-brands fa-whatsapp"></i>
              </a>
              <a href="#">
                <i className="fa-regular fa-envelope"></i>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              <li>Home</li>
              <li>Movies</li>
              <li>TV Shows</li>
              <li>Anime</li>
              <li>Web Series</li>
              <li>News</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li>Terms of Use</li>
              <li>Privacy Policy</li>
              <li>Security</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; 2026 MOVIEEXPLORER Explorer. All Rights Reserved.
        </div>
      </footer>
    </>
  );
}

export default Footer;
