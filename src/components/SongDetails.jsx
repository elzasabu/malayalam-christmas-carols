import { useState } from "react";

function SongDetails({ song, songs,openSong, goToSongs }) {

  const [fontSize, setFontSize] = useState(22);

  const currentIndex = songs.findIndex(
    (item) => item.id === song.id
  );

  function previousSong() {

    if (currentIndex > 0) {

      openSong(songs[currentIndex - 1]);

    }

  }

  function nextSong() {

    if (currentIndex < songs.length - 1) {

      openSong(songs[currentIndex + 1]);

    }

  }

  function copyLyrics() {

    navigator.clipboard.writeText(
      song.title + "\n\n" + song.lyrics
    );

    alert("Lyrics copied successfully!");

  }

  return (

    <div className="details-page">

      <button
  className="back-btn"
  onClick={goToSongs}
>
  ← Back to Songs
</button>


      <div className="lyrics-card">

        <p className="song-label">

          CHRISTMAS CAROL #{song.id}

        </p>


        <h1>{song.title}</h1>

        <h3>{song.englishTitle}</h3>


        <div className="lyrics-controls">

          <button
            onClick={() => setFontSize(fontSize - 2)}
            disabled={fontSize <= 14}
          >
            A-
          </button>

          <button
            onClick={() => setFontSize(fontSize + 2)}
            disabled={fontSize >= 36}
          >
            A+
          </button>

          <button onClick={copyLyrics}>
            📋 Copy Lyrics
          </button>

        </div>


        <div
          className="lyrics"
          style={{ fontSize: `${fontSize}px` }}
        >

          {song.lyrics}

        </div>


        <div className="song-navigation">

          <button
            onClick={previousSong}
            disabled={currentIndex === 0}
          >

            ← Previous Song

          </button>


          <button
            onClick={nextSong}
            disabled={currentIndex === songs.length - 1}
          >

            Next Song →

          </button>

        </div>

      </div>

    </div>

  );

}

export default SongDetails;