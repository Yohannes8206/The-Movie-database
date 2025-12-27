import {  Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import MovieDetail from "./MovieDetail";
import Search from "./Search";

function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/search">Search</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/search" element={<Search />} />
      </Routes>
    </>
    
  );
}

export default App;
