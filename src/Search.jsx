import { useSearchParams } from "react-router-dom";

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const genre = searchParams.get("genre");

  return (
    <div>
      <h2>Search Page</h2>

      <button onClick={() => setSearchParams({ genre: "comedy" })}>
        Filter by Comedy
      </button>

      {genre && <h3>Current Genre: {genre}</h3>}
    </div>
  );
}

export default Search;

