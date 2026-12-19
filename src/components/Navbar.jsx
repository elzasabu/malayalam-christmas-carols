function Navbar({ setPage }) {

  return (
    <nav className="navbar">

      <div
        className="logo"
        onClick={() => setPage("home")}
      >
        🎄 CarolBook
      </div>

      <div className="nav-links">

        <button onClick={() => setPage("home")}>
          Home
        </button>

        <button onClick={() => setPage("songs")}>
          Song Collection
        </button>

      </div>

    </nav>
  );
}

export default Navbar;