import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { moviesData } from "../Data";
import { Button } from "react-bootstrap";
import { SlActionUndo } from "react-icons/sl";

const Trailer = () => {
    const navigate = useNavigate()
  const { id } = useParams();
  const [movie, setMovie] = useState({});
  useEffect(() => {
    const result = moviesData.find((movie) => movie.id == id);
    setMovie(result);
  }, [id]);
  return (
    <div className="container my-5">
      <Button variant="outline-dark" onClick={() => navigate(-1)}>
        <SlActionUndo />
      </Button>
      <h1 className="text-center my-3">{movie.title}</h1>
      <iframe
        className="container my-3 py-2 border rounded shadow"
        width="1477"
        height="667"
        src={movie.trailer}
        title={movie.title}
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
    </div>
  );
};

export default Trailer;
