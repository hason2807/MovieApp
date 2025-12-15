import'./Banner.css'
const Banner = () => {
  return (
    <section className="home container" id="home">
      {/* Home Image */}
      <img
        src="https://movie-site-delta.vercel.app/img/home-background.png"
        alt="Home Background"
        className="home-img"
      />

      {/* Home Text */}
      <div className="home-text">
        <h1 className="home-tittle">
          Hitman's Wife's <br /> Bodyguard
        </h1>
        <p>Releasing 23 July</p>

        <a href="#" className="watch-btn">
          <i className="bx bx-right-arrow"></i>
          <span>Watch the trailler</span>
        </a>
      </div>
    </section>
  )
}

export default Banner
