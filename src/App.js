import { useEffect, useRef, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import ProjectList from "./components/ProjectList";
import { v7 as uuidv7 } from "uuid";
function App() {
  const nameRef = useRef();
  const priceRef = useRef();
  const descRef = useRef();
  const statusRef = useRef();

  const [projects, setProjects] = useState(
    JSON.parse(localStorage.getItem("projects")) || []
  );

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const handleStartTimer = (projectId) => {
    setProjects(
      projects.map((project) =>
        project.id === projectId
          ? { ...project, runningSince: Date.now() }
          : project
      )
    );
  };

  const handleStopTimer = (projectId) => {
    setProjects(
      projects.map((project) =>
        project.id === projectId
          ? {
              ...project,
              elapsed: project.elapsed + Date.now() - project.runningSince,
              runningSince: null,
            }
          : project
      )
    );
  };

  const createNewProject = () => {
    return {
      id: uuidv7(),
      name: nameRef.current.value,
      price: priceRef.current.value,
      description: descRef.current.value,
      status: statusRef.current.value,
      elapsed: 0,
      runningSince: null
    };
  };

  const handleCreateProject = () => {
    setProjects([...projects, createNewProject()]);
  };

  const handleUpdateProject = (projectId) => {
    setProjects(
      projects.map((project) =>
        project.id === projectId
          ? {
              ...project,
              name: nameRef.current.value,
              price: priceRef.current.value,
              description: descRef.current.value,
              status: statusRef.current.value,
            }
          : project
      )
    );
  };

  const handleDelete = (projectId) => {
    setProjects(projects.filter((project) => project.id !== projectId));
  };

  return (
    <>
      <Header
        onCreateProject={handleCreateProject}
        nameRef={nameRef}
        priceRef={priceRef}
        descRef={descRef}
        statusRef={statusRef}
      />
      <ProjectList
        projects={projects}
        nameRef={nameRef}
        priceRef={priceRef}
        descRef={descRef}
        statusRef={statusRef}
        onUpdateProject={handleUpdateProject}
        onDelete={handleDelete}
        onStartTimer = {handleStartTimer}
        onStopTimer = {handleStopTimer}
      />
    </>
  );
}

export default App;
