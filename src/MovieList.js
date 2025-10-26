import MovieCard from "./MovieCard";
import "./MovieList.css";


const MovieList = ({movies}) => 
    {
        return (
            <div className="movie-list">
                {movies.map ((m)=> (<MovieCard title={m.title}  description={m.description} rating={m.rating} posterURL={m.posterURL} />))}
            </div>

        );

}
export default MovieList;