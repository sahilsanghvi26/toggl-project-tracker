import React, { useEffect } from "react";
import { Button, Form } from "react-bootstrap";

const AddUpdateProject = ({
  onSubmit,
  nameRef,
  priceRef,
  descRef,
  statusRef,
  project,
}) => {
  useEffect(() => {
    nameRef.current.value = project?.name ?? "";
    priceRef.current.value = project?.price ?? "";
    descRef.current.value = project?.description ?? "";
    statusRef.current.value = project?.status ?? "Ongoing";
  }, []);
  return (
    <Form>
      <Form.Group className="mb-3">
        <Form.Label>Project Name</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter project name"
          ref={nameRef}
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Project Description</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter project description"
          ref={descRef}
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Price Per Hour</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter price per hour"
          ref={priceRef}
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Select Status</Form.Label>
        <Form.Select aria-label="Default select example" ref={statusRef}>
          <option value="Ongoing">Ongoing</option>
          <option value="Completed">Completed</option>
        </Form.Select>
      </Form.Group>
      <Button variant="primary" onClick={onSubmit}>
        {project ? "Update Project" : "Add Project"}
      </Button>
    </Form>
  );
};

export default AddUpdateProject;
