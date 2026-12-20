import React, { useState, useEffect } from "react";

import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import SongList from "./components/SongList.jsx";
import SongDetails from "./components/SongDetails.jsx";

import songs from "./data/songs.js";

function App() {

  const [page, setPage] = useState("home");
  const [selectedSong, setSelectedSong] = useState(null);

  // Navigate between pages
  const navigateToPage = (nextPage) => {

    window.history.pushState(
      { page: nextPage },
      "",
      window.location.pathname + window.location.search
    );

    setPage(nextPage);

    if (nextPage !== "details") {
      setSelectedSong(null);
    }

    window.scrollTo(0, 0);
  };

  // Open a particular song
  const openSong = (song) => {

    window.history.pushState(
      { page: "details", songId: song.id },
      "",
      window.location.pathname + window.location.search
    );

    setSelectedSong(song);
    setPage("details");

    window.scrollTo(0, 0);
  };

  // Return to song collection
  const goToSongs = () => {
    navigateToPage("songs");
  };

  // Handle mobile and browser back buttons
  useEffect(() => {

    window.history.replaceState(
      { page: "home" },
      ""
    );

    const handleBackButton = (event) => {

      const previousPage = event.state?.page || "home";

      setPage(previousPage);

      if (previousPage === "details") {

        const song = songs.find(
          (s) => s.id === event.state.songId
        );

        setSelectedSong(song || null);

      } else {
        setSelectedSong(null);
      }

      window.scrollTo(0, 0);

    };

    window.addEventListener("popstate", handleBackButton);

    return () => {
      window.removeEventListener("popstate", handleBackButton);
    };

  }, []);

  return (
    <div>

      <Navbar setPage={navigateToPage} />

      {page === "home" && (
        <Home
          setPage={navigateToPage}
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

    </div>
  );
}

export default App;