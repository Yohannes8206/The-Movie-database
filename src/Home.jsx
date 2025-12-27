import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Welcome to Movie Database</h1>

      <h3>Movie List</h3>
      <ul>
        <li><Link to="/movie/1">Movie 1</Link></li>
        <li><Link to="/movie/2">Movie 2</Link></li>
        <li><Link to="/movie/3">Movie 3</Link></li>
      </ul>
    </div>
  );
}

export default Home;



