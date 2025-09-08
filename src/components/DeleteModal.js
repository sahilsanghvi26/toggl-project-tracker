import React from 'react'
import { Button, Modal } from 'react-bootstrap';

const DeleteModal = ({ project ,show, handleClose, onDelete}) => {
    const handleDelete = () => {
        onDelete(project.id)
        handleClose();
    }
  return (
    <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Project?!</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete the project ?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            No
          </Button>
          <Button variant="primary" onClick={handleDelete}>
            Yes
          </Button>
        </Modal.Footer>
      </Modal>
  )
}

export default DeleteModal