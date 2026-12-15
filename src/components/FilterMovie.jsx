import React from 'react'
import { Button, Form } from 'react-bootstrap'
import ReactStarsImport from "react-stars";

const ReactStars = ReactStarsImport.default;

const FilterMovie = ({ filterTitle, setFilterTitle, filterRate, setFilterRate }) => {

    const handleTitle = (e) => {
        setFilterTitle(e.target.value)
    }
    const handleRate = (rate) => {
        setFilterRate(rate)
    }

    const reset = () => {
        setFilterTitle("")
        setFilterRate(0)
    }
    
  return (
    <div className="container my-3">
      <span>Filter By title </span>
      <Form.Control onChange={handleTitle} value={filterTitle} type="text" />
      <span>Filter by rate </span>
      <ReactStars
        count={5}
        size={32}
        color2={"#ffd700"}
        value={filterRate}
        half={false}
        onChange={handleRate}
      />
      <Button onClick={reset} variant="dark">Reset</Button>
    </div>
  );
};

export default FilterMovie