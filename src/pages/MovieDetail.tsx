import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MovieDetail.css";

const MOVIE_ID = 550;

const MovieDetail: React.FC = () => {
  const [movie, setMovie] = useState<any>(null);
  const [cast, setCast] = useState<any[]>([]);
  const [trailerKey, setTrailerKey] = useState<string>("");
  const [showVideo, setShowVideo] = useState(false);

  const axiosTMDB = axios.create({
    baseURL: "https://api.themoviedb.org/3",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiYmY0YWJjNGUzMTEyYzNhOGIyODMwMWMxYWQwMzllZSIsInN1YiI6IjY0MTI3N2Q2ZTE4ZTNmMDdkMDU1ZjY4OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.iw5OvKuR35yRllO8eoRWjvCQnlFmh8nieiLD9NpSDc8",
    },
  });

  useEffect(() => {
    const fetchMovieData = async () => {
      try {
        const movieRes = await axiosTMDB.get(
          `/movie/${MOVIE_ID}?language=en-US`
        );
        const castRes = await axiosTMDB.get(
          `/movie/${MOVIE_ID}/credits?language=en-US`
        );
        const videoRes = await axiosTMDB.get(
          `/movie/${MOVIE_ID}/videos?language=en-US`
        );

        setMovie(movieRes.data);
        setCast(castRes.data.cast.slice(0, 6));

        const trailer = videoRes.data.results.find(
          (v: any) => v.type === "Trailer"
        );
        setTrailerKey(trailer?.key);
      } catch (error) {
        console.error(error);
      }
    };

    fetchMovieData();
  }, []);

  const handlePlayVideo = () => {
    setShowVideo(true);
    document.querySelector(".video-container")?.classList.add("show-video");
  };

  const handleCloseVideo = () => {
    setShowVideo(false);
    document.querySelector(".video-container")?.classList.remove("show-video");
  };

  if (!movie) return null;

  return (
    <>
      {/* Play Container */}
      <div className="play-container container">
        <img
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          alt={movie.title}
          className="play-img"
        />

        <div className="play-text">
          <h2>{movie.title}</h2>

          <div className="rating">⭐ {movie.vote_average.toFixed(1)} / 10</div>

          <div className="tags">
            {movie.genres.map((g: any) => (
              <span key={g.id}>{g.name}</span>
            ))}
          </div>

          <button className="watch-btn" onClick={handlePlayVideo}>
            <i className="bx bx-right-arrow"></i>
            <span>Watch the trailer</span>
          </button>
        </div>

        <i
          className="bx bx-right-arrow play-movie"
          onClick={handlePlayVideo}
        ></i>

        {/* Video */}
        <div className="video-container">
          <div className="video-box">
            <iframe
              src={showVideo ? `https://www.youtube.com/embed/${trailerKey}?autoplay=1` : ""}
              allowFullScreen
            ></iframe>
            <i className="bx bx-x close-video" onClick={handleCloseVideo}></i>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="about-movie container">
        <h2>{movie.title}</h2>
        <p>{movie.overview}</p>

        <h2 className="cast-heading">Movie Cast</h2>
        <div className="cast">
          {cast.map((c) => (
            <div className="cast-box" key={c.id}>
              <img
                src={`https://image.tmdb.org/t/p/w300${c.profile_path}`}
                alt={c.name}
                className="cast-img"
              />
              <span className="cast-tittle">{c.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="download">
        <h2 className="download-title">Download</h2>
        <div className="download-links">
          <a href="play-page/Jumanji.mp4" download>480p</a>
          <a href="play-page/Jumanji.mp4" download>720p</a>
          <a href="play-page/Jumanji.mp4" download>1080p</a>
        </div>
      </div>

      <div className="copyright">
        <p>&#169; MovieVennie All Right Reserved</p>
      </div>
    </>
  );
};

export default MovieDetail;