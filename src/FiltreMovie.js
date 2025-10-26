import { Form, Button } from "react-bootstrap";
import { useState } from "react";
import "./FiltreMovie.css";


const FiltreMovie = ({ filter }) => {

const [title, setTitle] = useState("");
const [rating, setRating] = useState(0);

  const handleFilter = () => {
    filter({ title, rating });
  };

  return (
   <div className="filter-container">
      <h3 className="filter-title">🔍 Filter the movies </h3>

      <div className="filter-fields">
        
        <div className="filter-field">
          <label className="filter-label">Film title :</label>
          <Form.Control type="text"  placeholder="Barbie, Avatar..." value={title} onChange={(e) => setTitle(e.target.value)} className="filter-input"/>
        </div>

        <div className="filter-field">
          <label className="filter-label">Rating :</label>
          <Form.Select  value={rating} onChange={(e) => setRating(Number(e.target.value))} className="filter-select" >
            <option value={0}> Options </option>
            <option value={1}>⭐ 1+</option>
            <option value={2}>⭐⭐ 2+</option>
            <option value={3}>⭐⭐⭐ 3+</option>
            <option value={4}>⭐⭐⭐⭐ 4+</option>
            <option value={5}>⭐⭐⭐⭐⭐ 5</option>
          </Form.Select>
        </div>

        <div className="filter-button">
          <Button onClick={handleFilter} className="btn-filter">  🎀 Filtre </Button>
        </div>
      </div>
    </div>
  );
};

export default FiltreMovie;

