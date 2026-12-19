import { useState } from "react";

function SongList({ songs, openSong }) {

  const [search, setSearch] = useState("");

  const filteredSongs = songs.filter((song) =>

    song.title.toLowerCase().includes(search.toLowerCase()) ||

    song.englishTitle.toLowerCase().includes(search.toLowerCase())

  );

  return (

    <div className="song-page">

      <div className="song-heading">

        <p>OUR COLLECTION</p>

        <h1>Christmas Carol Songbook</h1>

        <h2>ക്രിസ്മസ് ഗാനശേഖരം</h2>

        <p>
          Find your favourite songs and sing together.
        </p>

      </div>


      <input

        type="text"

        className="search-box"

        placeholder="Search songs by name..."

        value={search}

        onChange={(e) => setSearch(e.target.value)}

      />


      <div className="song-grid">

        {filteredSongs.map((song) => (

          <div
            className="song-card"
            key={song.id}
            onClick={() => openSong(song)}
          >

            <span className="song-number">

              {String(song.id).padStart(2, "0")}

            </span>

            <h3>{song.title}</h3>

            <p>{song.englishTitle}</p>

            <button>

              View Lyrics →

            </button>

          </div>

        ))}

      </div>


      {filteredSongs.length === 0 && (

        <p className="no-results">

          No songs found!

        </p>

      )}

    </div>

  );

}

export default SongList;