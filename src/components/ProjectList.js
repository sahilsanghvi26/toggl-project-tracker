import React from "react";
import { Container, Row } from "react-bootstrap";
import ProjectCard from "./ProjectCard";

const ProjectList = ({
  projects,
  nameRef,
  priceRef,
  descRef,
  statusRef,
  onUpdateProject,
  onDelete,
  onStartTimer,
  onStopTimer
}) => {
  return (
    <Container className="mt-3">
      <Row>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            nameRef={nameRef}
            priceRef={priceRef}
            descRef={descRef}
            statusRef={statusRef}
            onUpdateProject={onUpdateProject}
            onDelete = {onDelete}
            onStartTimer = {onStartTimer}
            onStopTimer = {onStopTimer}
          />
        ))}
      </Row>
    </Container>
  );
};

export default ProjectList;
