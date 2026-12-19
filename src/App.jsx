import { useState } from "react";

import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import SongList from "./components/SongList.jsx";
import SongDetails from "./components/SongDetails.jsx";

import songs from "./data/songs.js";

import "./App.css";


function App() {

  const [page, setPage] = useState("home");

  const [selectedSong, setSelectedSong] = useState(null);


  function openSong(song) {

    setSelectedSong(song);

    setPage("details");

    window.scrollTo(0, 0);

  }


  function goToSongs() {

    setPage("songs");

    window.scrollTo(0, 0);

  }


  return (

    <div className="app">

      <Navbar setPage={setPage} />


      {page === "home" && (

        <Home
          setPage={setPage}
          totalSongs={songs.length}
        />

      )}


      {page === "songs" && (

        <SongList
          songs={songs}
          openSong={openSong}
        />

      )}


      {page === "details" && selectedSong && (

        <SongDetails
          song={selectedSong}
          songs={songs}
          openSong={openSong}
          goToSongs={goToSongs}
        />

      )}


      <footer>

        <p>

          Made with ❤️ for the joy of Christmas

        </p>

        <p>

          © 2026 Malayalam Christmas Carol Songbook

        </p>

      </footer>

    </div>

  );

}

export default App;