import React from 'react';
import TaskItem from './TaskItem';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

function TaskList({ tasks, onToggleTask, onDeleteTask, onEditTask, onReorder, selectedTaskIds = [], onSelectTask, onSelectAll }) {
  if (tasks.length === 0) {
    return null;
  }

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    if (result.source.index === result.destination.index) return;
    const reordered = Array.from(tasks);
    const [removed] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, removed);
    onReorder(reordered);
  };

  const allTaskIds = tasks.map(task => task.id);
  const allSelected = selectedTaskIds.length === allTaskIds.length && allTaskIds.length > 0;

  return (
    <div className="task-list">
      <div className="task-list-header">
        <input
          type="checkbox"
          checked={allSelected}
          onChange={() => onSelectAll(allTaskIds)}
          aria-label="Select all tasks"
          className="master-checkbox"
        />
        <h3>Tasks ({tasks.length})</h3>
      </div>
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="task-list-droppable">
          {(provided) => (
            <div
              className="tasks-container"
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              {tasks.map((task, idx) => (
                <Draggable key={task.id} draggableId={String(task.id)} index={idx}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className={`draggable-task${snapshot.isDragging ? ' dragging' : ''}`}
                    >
                      <div {...provided.dragHandleProps} className="drag-handle">☰</div>
                      <input
                        type="checkbox"
                        checked={selectedTaskIds.includes(task.id)}
                        onChange={() => onSelectTask(task.id)}
                        aria-label="Select task"
                        className="task-checkbox"
                      />
                      <TaskItem
                        task={task}
                        onToggle={onToggleTask}
                        onDelete={onDeleteTask}
                        onEditTask={onEditTask}
                      />
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}

export default TaskList; 