function Home({ setPage, totalSongs }) {

  return (

    <section className="home">

      <div className="home-content">

        <p className="small-heading">
          ✨ THE JOY OF CHRISTMAS ✨
        </p>

        <h1>
          St. George Jacobite Syrian Orthodox Church
          <br />
        </h1>
        <h2>
          Adichanalloor
        </h2>

        <h2>
          മലയാളം ക്രിസ്മസ് കരോൾ ഗാനങ്ങൾ
        </h2>

        <p className="description">

          18 - 22 ഡിസംബർ 2026
          <br />
          
          Celebrate the magic of Christmas
          through music, memories and togetherness.

          Explore our collection of Malayalam
          Christmas carols and sing along!

        </p>

        <div className="song-count">

          🎵 {totalSongs} Songs in our collection

        </div>

        <button
          className="explore-btn"
          onClick={() => setPage("songs")}
        >

          Explore Song Collection →

        </button>

      </div>

      <div className="christmas-decoration">

        <span>🎄</span>
        <span>⭐</span>
        <span>🎁</span>

      </div>

    </section>

  );

}

export default Home;