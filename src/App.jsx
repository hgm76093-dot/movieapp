import { useState } from "react";
import NavBar from "./components/NavBar";

import { moviesData } from "./Data";

import { Route, Routes } from "react-router";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import ErrorPage from "./pages/ErrorPage";
import Description from "./pages/Description";
import Trailer from "./pages/Trailer";

const App = () => {
  const [movies, setMovies] = useState(moviesData);

  const [filterTitle, setFilterTitle] = useState("");
  const [filterRate, setFilterRate] = useState(0);

  const add = (newMovie) => {
    setMovies([newMovie, ...movies]);
  };

  return (
    <div>
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              add={add}
              filterTitle={filterTitle}
              setFilterTitle={setFilterTitle}
              filterRate={filterRate}
              setFilterRate={setFilterRate}
              movies={movies}
            />
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/*" element={<ErrorPage />} />
        <Route path="/description/:id" element={<Description />} />
        <Route path="/trailer/:id" element={<Trailer />} />
      </Routes>
    </div>
  );
};

export default App;
