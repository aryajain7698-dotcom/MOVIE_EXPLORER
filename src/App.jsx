import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import Home from './Home';
import Movielist from './Movielist';
import Moviepage from './Moviepage';
import Watchlist from './Watchlist';
import Tvlist from './Tvlist';
import Tvpage from './Tvpage';
import People from './People';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/:id" element={<Moviepage />} />
          <Route path="/Watchlist" element={<Watchlist />} />
          <Route path="/Movielist" element={<Movielist />} />
          <Route path="/Movielist/:id" element={<Moviepage />} />
          <Route path="/Tvlist" element={<Tvlist />} />
          <Route path="/Tvlist/:id" element={<Tvpage />} />
          <Route path="/People" element={<People />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App