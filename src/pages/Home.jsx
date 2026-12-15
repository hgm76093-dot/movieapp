import AddMovie from "../components/AddMovie";
import FilterMovie from "../components/FilterMovie";
import MovieList from "../components/MovieList";

const Home = ({
  add,
  filterTitle,
  filterRate,
  setFilterTitle,
  setFilterRate,
  movies
}) => {
  return (
    <div>
      <AddMovie add={add} />
      <FilterMovie
        filterTitle={filterTitle}
        setFilterTitle={setFilterTitle}
        filterRate={filterRate}
        setFilterRate={setFilterRate}
      />
      <MovieList
        movies={movies}
        filterTitle={filterTitle}
        filterRate={filterRate}
      />
    </div>
  );
};

export default Home