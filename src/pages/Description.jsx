import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { moviesData } from '../Data'
import { Button } from 'react-bootstrap'
import { SlActionUndo } from 'react-icons/sl'

const Description = () => {
    const navigate = useNavigate()
    const {id} = useParams()
    const [movie,setMovie] = useState({})
    useEffect(() => {
        const result = moviesData.find((movie) => movie.id == id)
        setMovie(result)
    }, [id])
  return (
    <div className="container my-5">
      <Button variant='outline-dark' onClick={() => navigate(-1)}>
        <SlActionUndo />
      </Button>
      <div className="container text-center p-3 my-5 border">
        <h1 className="my-3">{movie.title}</h1>
        <p> {movie.description}</p>
      </div>
    </div>
  );
}

export default Description