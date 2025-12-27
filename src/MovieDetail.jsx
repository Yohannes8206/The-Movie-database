import { useParams } from "react-router-dom";

function MovieDetail() {
  const { id } = useParams();

  return (
    <div>
      <h2>Movie Detail Page</h2>
      <p>Now showing details for Movie #{id}</p>
    </div>
  );
}

export default MovieDetail;

