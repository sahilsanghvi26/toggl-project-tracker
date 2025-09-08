import React from "react";
import { Badge } from "react-bootstrap";

const ProjectBadge = ({ status }) => {
  if (status === "Ongoing") {
    return (
      <Badge pill bg="info" size="md">
        Ongoing
      </Badge>
    );
  }

  return (
    <Badge pill bg="success" size="md">
      Completed
    </Badge>
  );
};

export default ProjectBadge;
