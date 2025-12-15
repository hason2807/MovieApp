import { useEffect, useState } from "react";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "./Popular.css"; // dùng chung CSS với Popular

// TMDB API Now Playing
const API_URL =
  "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1";

const AUTH_TOKEN =
  "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiYmY0YWJjNGUzMTEyYzNhOGIyODMwMWMxYWQwMzllZSIsInN1YiI6IjY0MTI3N2Q2ZTE4ZTNmMDdkMDU1ZjY4OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.iw5OvKuR35yRllO8eoRWjvCQnlFmh8nieiLD9NpSDc8";

const NowPlaying = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get(API_URL, {
        headers: {
          accept: "application/json",
          Authorization: AUTH_TOKEN,
        },
      })
      .then((res) => setMovies(res.data.results))
      .catch((err) => console.log("API Error:", err));
  }, []);

  return (
    <section className="popular container" id="now-playing">
      {/* Heading */}
      <div className="heading">
        <h2 className="heading-title">Now Playing</h2>
      </div>

      {/* Swiper Content */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        breakpoints={{
          280: { slidesPerView: 1 },
          320: { slidesPerView: 2 },
          510: { slidesPerView: 2 },
          750: { slidesPerView: 3 },
          900: { slidesPerView: 4 },
        }}
        className="popular-content"
      >
        {/* Render API giống UI cũ */}
        {movies.map((movie: any) => (
          <SwiperSlide key={movie.id}>
            <div className="movie-box">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`}
                alt={movie.title}
                className="movie-box-img"
              />

              <div className="box-text">
                <h1 className="movie-tittle">{movie.title}</h1>

                <span className="movie-type">now playing</span>

                <a href="#" className="watch-btn play-btn">
                  <i className="bx bx-right-arrow"></i>
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default NowPlaying;
