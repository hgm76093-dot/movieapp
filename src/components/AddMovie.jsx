import React, { useState } from 'react'
import { Button, Form, Modal } from 'react-bootstrap';

const AddMovie = ({add}) => {
      const [show, setShow] = useState(false);

      const [title, setTitle] = useState("");
      const [description, setDescription] = useState("");
      const [rate, setRate] = useState(0);
      const [posterUrl, setPosterUrl] = useState("");

      const handleTitle = (e) => setTitle(e.target.value);
        const handleDescription = (e) => setDescription(e.target.value);
        const handleRate = (e) => setRate(e.target.value);
        const handlePosterUrl = (e) => setPosterUrl(e.target.value);

      const handleClose = () => setShow(false);
      const handleShow = () => setShow(true);
      
      const handleAddMovie = () => {
        const newMovie = {
            id: Math.random(), title, description, rate, posterUrl
        }
        add(newMovie)
        handleClose()
      }
  return (
    <div className="container mt-3">
      <Button variant="primary" onClick={handleShow}>
        Add movie
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Adding new movie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Title</Form.Label>
              <Form.Control
                value={title}
                onChange={handleTitle}
                type="text"
                placeholder="The Joker"
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Description</Form.Label>
              <Form.Control
                value={description}
                onChange={handleDescription}
                as="textarea"
                rows={3}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Rate</Form.Label>
              <Form.Control max={5} min={0} value={rate} onChange={handleRate} type="number" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Poster URL</Form.Label>
              <Form.Control
                value={posterUrl}
                onChange={handlePosterUrl}
                type="text"
                placeholder="https://www.google.com/movies/joker.png"
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAddMovie}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default AddMovie