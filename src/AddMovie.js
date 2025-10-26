import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import movies from "./movies";


const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    background: "linear-gradient(145deg, #ffe6eb, #fff0f5)",
    color: "#5a295e",
    padding: "35px 30px",
    borderRadius: "20px",
    boxShadow: "0 8px 20px rgba(255, 182, 193, 0.5)",
    maxWidth: "520px",
    margin: "40px auto",
    fontFamily: "'Poppins', sans-serif",
    border: "1px solid #f8b6c8",
  },

  title: {
    textAlign: "center",
    color: "#d63384",
    marginBottom: "25px",
    fontSize: "1.9rem",
    fontWeight: "700",
    letterSpacing: "1px",
    textShadow: "0 1px 2px rgba(255, 192, 203, 0.6)",
  },

  formLabel: {
    color: "#b31b6c",
    fontWeight: "500",
    fontSize: "1rem",
    marginBottom: "6px",
  },

  formControl: {
    backgroundColor: "#fff",
    border: "1px solid #f8b6c8",
    color: "#5a295e",
    borderRadius: "14px",
    padding: "12px 14px",
    marginBottom: "12px",
    fontSize: "1rem",
    transition: "all 0.3s ease",
  },

  formControlFocus: {
    border: "1px solid #d63384",
    boxShadow: "0 0 0 3px rgba(255, 192, 203, 0.4)",
  },

  range: {
    accentColor: "#ff66a3",
    width: "100%",
    marginTop: "5px",
  },

  button: {
    background: "linear-gradient(90deg, #ff6f91, #ff8fab)",
    border: "none",
    color: "white",
    padding: "14px",
    borderRadius: "14px",
    marginTop: "20px",
    width: "100%",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    letterSpacing: "0.5px",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 10px rgba(255, 105, 180, 0.4)",
  },

  buttonHover: {
    background: "linear-gradient(90deg, #ff8fab, #ffa6c9)",
    transform: "translateY(-2px)",
    boxShadow: "0 6px 15px rgba(255, 182, 193, 0.6)",
  },
};

const AddMovie = ({ addMovie }) => {

    const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 1,
  });

//   const [movie, setMovie] = useState(movies);

  const addNewMovie = () => {
    //  setMovie([...movie, newMovie]);
    addMovie(newMovie);
    alert(`🎬 Film "${newMovie.title}" add succeeded !`);
  };

   const handleChange = (e) => {
     const { name, value } = e.target;
      setNewMovie({ ...newMovie, [name]: value });
  };

  return (
     <div style={styles.container} className="add-movie-container">
      <h2 style={styles.title}>➕ Add Movie &nbsp;</h2>

      <Form>
        <Form.Group className="mb-3" controlId="movieName">
          <Form.Label style={styles.formLabel}>Movie name &nbsp;</Form.Label>
          <Form.Control name="title" type="text" placeholder="Game of Thrones" style={styles.formControl} value={newMovie.title}  onChange={handleChange} />
        </Form.Group>
        <br />
        <Form.Group className="mb-3" controlId="movieDesc">
          <Form.Label style={styles.formLabel}>Description &nbsp;</Form.Label>
          <Form.Control name="description" as="textarea" rows={3}  style={styles.formControl} value={newMovie.description}  onChange={handleChange} />
        </Form.Group>
        <br />
        <Form.Group className="mb-3" controlId="moviePoster">
          <Form.Label style={styles.formLabel}>Poster URL &nbsp;</Form.Label>
          <Form.Control name="posterURL" type="text" placeholder="Movie's URL" style={styles.formControl}  value={newMovie.posterURL}  onChange={handleChange}/>
        </Form.Group>
        <br />
        <Form.Label style={styles.formLabel}>Rating &nbsp;</Form.Label>
         <select name="rating" value={newMovie.rating}  style={styles.formControl}  onChange={handleChange}>
          <option value={1}>⭐</option>
          <option value={2}>⭐⭐</option>
          <option value={3}>⭐⭐⭐</option>
          <option value={4}>⭐⭐⭐⭐</option>
          <option value={5}>⭐⭐⭐⭐⭐</option>
        </select>
        <br />
        <Button style={styles.button} onClick={addNewMovie} > Add  </Button>
      </Form>
      </div>
  );
};

export default AddMovie;
