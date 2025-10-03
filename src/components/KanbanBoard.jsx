import React, { useEffect, useState } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import Column from "./Column";

function KanbanBoard() {
  
  const [completed, setCompleted] = useState([]);
  const [incomplete, setIncomplete] = useState([]);
  const [backlog, setBacklog] = useState([]);  

  
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((response) => response.json())
      .then((json) => {
        setCompleted(json.filter((task) => task.completed));
        setIncomplete(json.filter((task) => !task.completed));
      });
  }, []);

  
  const handleDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return; 
    if (source.droppableId === destination.droppableId) return;

    let movedTask;

    
    if (source.droppableId === "1") {
      movedTask = findItemById(draggableId, incomplete);
      setIncomplete(removeItemById(draggableId, incomplete));
    } else if (source.droppableId === "2") {
      movedTask = findItemById(draggableId, completed);
      setCompleted(removeItemById(draggableId, completed));
    } else if (source.droppableId === "3") {
      movedTask = findItemById(draggableId, backlog);
      setBacklog(removeItemById(draggableId, backlog));
    }

    if (!movedTask) return;

    
    if (destination.droppableId === "1") {
      setIncomplete([movedTask, ...incomplete]);
    } else if (destination.droppableId === "2") {
      setCompleted([movedTask, ...completed]);
    } else if (destination.droppableId === "3") {
      setBacklog([movedTask, ...backlog]);
    }
  };

  
  const findItemById = (id, array) => array.find((item) => String(item.id) === String(id));
  const removeItemById = (id, array) => array.filter((item) => String(item.id) !== String(id));

  
  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <h2 style={{ textAlign: "center" }}>PROGRESS BOARD</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <Column title="TO DO" tasks={incomplete} id="1" />
        <Column title="DONE" tasks={completed} id="2" />
        <Column title="BACKLOG" tasks={backlog} id="3" />
      </div>
    </DragDropContext>
  );
}

export default KanbanBoard;
