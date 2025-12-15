import "./Header.css"; // Nhớ tạo file CSS
import { Link } from "react-router";
const Header = () => {
  const scrollToPopular = () => {
    const el = document.getElementById("popular");
    el?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToNowPlaying = () => {
    const el = document.getElementById("now-playing");
    el?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <header>
      <div className="nav container">
        {/* Logo */}
        <a href="index.html" className="logo">
          Movie<span>Vennie</span>
        </a>

        {/* Search Box */}
        <div className="search-box">
          <input type="search" id="search-input" placeholder="Search Movie" />
          <i className="bx bx-search"></i>
        </div>

        {/* User */}
        <a href="#" className="user">
          <img
            src="https://movie-site-delta.vercel.app/img/user.png"
            alt=""
            className="user-img"
          />
        </a>

        {/* Navbar */}
        <div className="navbar">
          <Link to="/" className="nav-link nav-active">
            <i className="bx bx-home"></i>
            <span className="nav-link-tittle">Home</span>
          </Link>
          <Link to="/" className="nav-link" onClick={scrollToPopular}>
            <i className="bx bxs-hot"></i>
            <span className="nav-link-tittle">Trending</span>
          </Link>

          <Link to="/" className="nav-link" onClick={scrollToNowPlaying}>
            <i className="bx bx-tv"></i>
            <span className="nav-link-tittle">Explore</span>
          </Link>
          <Link to="/movie-detail" className="nav-link">
            <i className="bx bx-tv"></i>
            <span className="nav-link-tittle">Movies</span>
          </Link>
          <Link to="#home" className="nav-link">
            <i className="bx bx-heart"></i>
            <span className="nav-link-tittle">Favorite</span>
          </Link>
        </div>
      </div>
    </header>
  );
};
export default Header;
