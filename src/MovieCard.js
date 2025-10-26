import {Button, Card } from 'react-bootstrap';
import "./MovieCard.css";


function MovieCard ({posterURL,title,description,rating}) {
  return (
    <Card >
      <Card.Img variant="top" src={posterURL} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>
          {description}
        </Card.Text>
        <Button variant="primary">{rating}</Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;