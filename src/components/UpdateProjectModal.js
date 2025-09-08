import React from "react";
import { Modal } from "react-bootstrap";
import AddUpdateProject from "./AddUpdateProject";

const UpdateProjectModal = ({
  show,
  handleClose,
  project,
  nameRef,
  priceRef,
  descRef,
  statusRef,
  onUpdateProject,
}) => {
  const handleUpdateProject = () => {
    onUpdateProject(project.id);
    handleClose();
  };
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Modal heading</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <AddUpdateProject
          project={project}
          nameRef={nameRef}
          priceRef={priceRef}
          descRef={descRef}
          statusRef={statusRef}
          onSubmit={handleUpdateProject}
        />
      </Modal.Body>
    </Modal>
  );
};

export default UpdateProjectModal;
