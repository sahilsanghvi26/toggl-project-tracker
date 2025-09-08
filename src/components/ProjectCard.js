import { faPencilSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import { Button, Card, Col, Stack } from "react-bootstrap";
import ProjectBadge from "./ProjectBadge";
import UpdateProjectModal from "./UpdateProjectModal";
import DeleteModal from "./DeleteModal";
import Helpers from "./Helpers";
import TimerButton from "./TimerButton";

const ProjectCard = ({
  project,
  nameRef,
  priceRef,
  descRef,
  statusRef,
  onUpdateProject,
  onDelete,
  onStartTimer,
  onStopTimer,
}) => {
  const { id, name, price, description, status, runningSince, elapsed } =
    project;
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [showDeleteModal, setDeleteModalShow] = useState(false);
  const handleDeleteModalClose = () => setDeleteModalShow(false);
  const handleDeleteModalShow = () => setDeleteModalShow(true);

  const handleStartTimer = () => {
    onStartTimer(id);
  };

  const handleStopTimer = () => {
    onStopTimer(id);
  };

  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(count + 1);console.log(count);
      
    }, 50);

    return () => (
      clearInterval(interval)
    );
  }, [count]);

  return (
    <>
      <UpdateProjectModal
        show={show}
        handleClose={handleClose}
        project={project}
        nameRef={nameRef}
        priceRef={priceRef}
        descRef={descRef}
        statusRef={statusRef}
        onUpdateProject={onUpdateProject}
      />
      <DeleteModal
        show={showDeleteModal}
        handleClose={handleDeleteModalClose}
        onDelete={onDelete}
        project={project}
      />
      <Col md={3} className="mt-3">
        <Card border="info">
          <Card.Header>
            <Stack direction="horizontal">
              <h4 className="me-auto">{name}</h4>
              <div className="vr" />
              <p className="my-auto ms-2">${price}</p>
            </Stack>
          </Card.Header>
          <Card.Body>
            <Card.Text>
              <p>{description}</p>
              <h2 className="text-center">
                {Helpers.renderElapsedString(elapsed, runningSince)}
              </h2>
            </Card.Text>

            <Stack direction="horizontal" gap={3} className="mt-4">
              <ProjectBadge status={status} />
              <Button
                variant="outline-danger"
                className="ms-auto"
                size="sm"
                onClick={handleDeleteModalShow}
              >
                <FontAwesomeIcon
                  icon={faTrash}
                  onClick={handleDeleteModalShow}
                />
              </Button>
              <Button variant="outline-warning" size="sm" onClick={handleShow}>
                <FontAwesomeIcon icon={faPencilSquare} onClick={handleShow} />
              </Button>
            </Stack>
            <div className="d-grid mt-2">
              <TimerButton
                isRunning={runningSince}
                onStartTimer={handleStartTimer}
                onStopTimer={handleStopTimer}
                isCompleted={status === "Completed"}
              />
            </div>
          </Card.Body>
        </Card>
      </Col>
    </>
  );
};

export default ProjectCard;
