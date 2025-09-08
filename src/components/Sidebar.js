import React from "react";
import { Offcanvas } from "react-bootstrap";
import AddProject from "./AddUpdateProject";

const Sidebar = ({
  show,
  handleClose,
  onCreateProject,
  nameRef,
  priceRef,
  descRef,
  statusRef,
}) => {
  const handleCreateProject = () => {
    onCreateProject();
    handleClose();
  };
  return (
    <Offcanvas show={show} onHide={handleClose} placement="end">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Add Project</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <AddProject
          onSubmit={handleCreateProject}
          nameRef={nameRef}
          priceRef={priceRef}
          descRef={descRef}
          statusRef={statusRef}
        />
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default Sidebar;
