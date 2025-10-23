import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, Card, Modal, Container, Form } from 'react-bootstrap';
import axios from 'axios';
import Entry from './single-entry.component.jsx';
import { useEffect, useState } from 'react';

function Entries() {
  const [entries, setEntries] = useState([]);
  const [refreshData, setRefreshData] = useState(false);
  const [changeEntry, setChangeEntry] = useState({ change: false, id: 0 });
  const [changeIngredient, setChangeIngredient] = useState({ change: false, id: 0 });
  const [newIngredientName, setNewIngredientName] = useState('');
  const [addNewEntry, setAddNewEntry] = useState(false);
  const [newEntry, setNewEntry] = useState({
    dish: '',
    ingredients: '',
    calories: 0,
    fat: 0
  });

  useEffect(() => {
    getAllEntries();
  }, []);

  useEffect(() => {
    if (refreshData) {
      setRefreshData(false);
      getAllEntries();
    }
  }, [refreshData]);

  // --- API Calls ---
  const getAllEntries = async () => {
    try {
      const response = await axios.get('http://localhost:8000/entries');
      if (response.status === 200) setEntries(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addSingleEntry = async () => {
    try {
      await axios.post('http://localhost:8000/entry/create', {
        ...newEntry,
        fat: parseFloat(newEntry.fat)
      });
      setAddNewEntry(false);
      setRefreshData(true);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteSingleEntry = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/entry/delete/${id}`);
      setRefreshData(true);
    } catch (err) {
      console.error(err);
    }
  };

  const changeSingleEntry = async () => {
    try {
      await axios.put(`http://localhost:8000/entry/update/${changeEntry.id}`, newEntry);
      setChangeEntry({ change: false, id: 0 });
      setRefreshData(true);
    } catch (err) {
      console.error(err);
    }
  };

  const changeIngredientForEntry = async () => {
    try {
      await axios.put(`http://localhost:8000/ingredient/update/${changeIngredient.id}`, {
        ingredients: newIngredientName
      });
      setChangeIngredient({ change: false, id: 0 });
      setRefreshData(true);
    } catch (err) {
      console.error(err);
    }
  };

  // --- Handlers ---
  const openChangeEntryModal = (entry) => {
    setNewEntry({
      dish: entry.dish,
      ingredients: entry.ingredients,
      calories: entry.calories,
      fat: entry.fat
    });
    setChangeEntry({ change: true, id: entry._id });
  };

  const openChangeIngredientModal = (entry) => {
    setNewIngredientName(entry.ingredients);
    setChangeIngredient({ change: true, id: entry._id });
  };

  // --- JSX ---
  return (
    <div>
      <Container className="my-3">
        <Button onClick={() => setAddNewEntry(true)}>Track Today's Calories</Button>
      </Container>

      <Container>
        {entries.map((entry, i) => (
          <Entry
            key={i}
            entryData={entry}
            deleteSingleEntry={deleteSingleEntry}
            setChangeEntry={() => openChangeEntryModal(entry)}
            setChangeIngredient={() => openChangeIngredientModal(entry)}
          />
        ))}
      </Container>

      {/* Add Entry Modal */}
      <Modal show={addNewEntry} onHide={() => setAddNewEntry(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Calorie Entry</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Dish</Form.Label>
              <Form.Control
                value={newEntry.dish}
                onChange={(e) => setNewEntry({ ...newEntry, dish: e.target.value })}
              />
              <Form.Label>Ingredients</Form.Label>
              <Form.Control
                value={newEntry.ingredients}
                onChange={(e) => setNewEntry({ ...newEntry, ingredients: e.target.value })}
              />
              <Form.Label>Calories</Form.Label>
              <Form.Control
                type="number"
                value={newEntry.calories}
                onChange={(e) => setNewEntry({ ...newEntry, calories: e.target.value })}
              />
              <Form.Label>Fat</Form.Label>
              <Form.Control
                type="number"
                value={newEntry.fat}
                onChange={(e) => setNewEntry({ ...newEntry, fat: e.target.value })}
              />
            </Form.Group>
          </Form>
          <div className="mt-3 d-flex justify-content-end">
            <Button variant="primary" onClick={addSingleEntry}>Add</Button>
            <Button variant="secondary" className="ms-2" onClick={() => setAddNewEntry(false)}>Cancel</Button>
          </div>
        </Modal.Body>
      </Modal>

      {/* Change Ingredient Modal */}
      <Modal show={changeIngredient.change} onHide={() => setChangeIngredient({ change: false, id: 0 })} centered>
        <Modal.Header closeButton>
          <Modal.Title>Change Ingredient</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>New Ingredient</Form.Label>
            <Form.Control
              value={newIngredientName}
              onChange={(e) => setNewIngredientName(e.target.value)}
            />
          </Form.Group>
          <div className="mt-3 d-flex justify-content-end">
            <Button variant="primary" onClick={changeIngredientForEntry}>Change</Button>
            <Button variant="secondary" className="ms-2" onClick={() => setChangeIngredient({ change: false, id: 0 })}>Cancel</Button>
          </div>
        </Modal.Body>
      </Modal>

      {/* Change Entry Modal */}
      <Modal show={changeEntry.change} onHide={() => setChangeEntry({ change: false, id: 0 })} centered>
        <Modal.Header closeButton>
          <Modal.Title>Change Entry</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Dish</Form.Label>
              <Form.Control
                value={newEntry.dish}
                onChange={(e) => setNewEntry({ ...newEntry, dish: e.target.value })}
              />
              <Form.Label>Ingredients</Form.Label>
              <Form.Control
                value={newEntry.ingredients}
                onChange={(e) => setNewEntry({ ...newEntry, ingredients: e.target.value })}
              />
              <Form.Label>Calories</Form.Label>
              <Form.Control
                type="number"
                value={newEntry.calories}
                onChange={(e) => setNewEntry({ ...newEntry, calories: e.target.value })}
              />
              <Form.Label>Fat</Form.Label>
              <Form.Control
                type="number"
                value={newEntry.fat}
                onChange={(e) => setNewEntry({ ...newEntry, fat: e.target.value })}
              />
            </Form.Group>
          </Form>
          <div className="mt-3 d-flex justify-content-end">
            <Button variant="primary" onClick={changeSingleEntry}>Change</Button>
            <Button variant="secondary" className="ms-2" onClick={() => setChangeEntry({ change: false, id: 0 })}>Cancel</Button>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default Entries;
