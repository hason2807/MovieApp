import Header from "../layout/Header/Header";
import Banner from "../layout/Banner/Banner";
import Popular from "../pages/Popular";
import NowPlaying from "../pages/NowPlaying";
import Upcoming from "../pages/Upcoming";
import TopRated from "../pages/TopRated";
import Footer from "../layout/Footer/Footer";

const HomePage = () => {
  return (
     <div>
      <Header />
      <Banner />
      <Popular />
      <NowPlaying />
      <Upcoming />
      <TopRated />
      <Footer/>
    </div>
  )
}

export default HomePage
