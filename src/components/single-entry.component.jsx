import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, Card, Row, Col } from 'react-bootstrap';

const Entry = ({ entryData, setChangeIngredient, deleteSingleEntry, setChangeEntry }) => {
  
  // helper functions
  function handleDelete() {
    if (window.confirm(`Delete "${entryData.dish}"?`)) {
      deleteSingleEntry(entryData._id);
    }
  }

  function handleChangeIngredient() {
    setChangeIngredient({
      change: true,
      id: entryData._id
    });
  }

  function handleChangeEntry() {
    setChangeEntry({
      change: true,
      id: entryData._id
    });
  }

  // render
  return (
    <Card className="my-2 shadow-sm">
      <Card.Body>
        <Row className="align-items-center">
          <Col><strong>Dish:</strong> {entryData?.dish}</Col>
          <Col><strong>Ingredients:</strong> {entryData?.ingredients}</Col>
          <Col><strong>Calories:</strong> {entryData?.calories}</Col>
          <Col><strong>Fat:</strong> {entryData?.fat}</Col>
          <Col xs="auto">
            <Button variant="outline-danger" size="sm" onClick={handleDelete}>Delete</Button>
          </Col>
          <Col xs="auto">
            <Button variant="outline-primary" size="sm" onClick={handleChangeIngredient}>Change Ingredients</Button>
          </Col>
          <Col xs="auto">
            <Button variant="outline-success" size="sm" onClick={handleChangeEntry}>Change Entry</Button>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default Entry;
