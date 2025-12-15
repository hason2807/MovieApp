import { BrowserRouter, Routes, Route,} from "react-router";
import HomePage from "./pages/HomePage";
import MovieDetail from "./pages/MovieDetail";
import DetailLayout from "./layout/DetailLayout";
function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>

        {/* HOME */}
        <Route path="/" element={<HomePage />}></Route>
        {/* MOVIE DETAIL */}
        <Route path="/movie-detail" element={<DetailLayout />}>
          <Route index element={<MovieDetail />} />
        </Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}
export default App
