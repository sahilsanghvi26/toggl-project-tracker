import React from "react";
import { Button } from "react-bootstrap";

const TimerButton = ({isRunning, onStartTimer, onStopTimer,  isCompleted}) => {
  if(isCompleted) {
    return (
      <Button variant="outline-secondary" size="sm" disabled={true}>
        Start Timer
      </Button>
    );
  }
  
  if(isRunning) {
    return (
      <Button variant="outline-danger" size="sm" onClick={onStopTimer}>
        Stop Timer
      </Button>
    );
  }

  return (
    <Button variant="outline-success" size="sm" onClick={onStartTimer}>
      Start Timer
    </Button>
  );
};

export default TimerButton;
