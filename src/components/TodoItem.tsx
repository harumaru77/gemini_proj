import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import type { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  index: number;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, direction: 'up' | 'down') => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, index, onToggle, onDelete, onMove }) => {
  return (
    <Draggable draggableId={todo.id} index={index}>
      {(provided, snapshot) => (
        <li 
          className={`todo-item ${todo.completed ? 'completed' : ''} ${snapshot.isDragging ? 'dragging' : ''}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <label className="checkbox-container">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo.id)}
            />
            <span className="checkmark"></span>
          </label>
          <span className="todo-text">{todo.text}</span>
          <div className="item-actions">
            <button className="move-button" onClick={() => onMove(todo.id, 'up')}>▲</button>
            <button className="move-button" onClick={() => onMove(todo.id, 'down')}>▼</button>
            <button className="delete-button" onClick={() => onDelete(todo.id)}>
              삭제
            </button>
          </div>
        </li>
      )}
    </Draggable>
  );
};

export default TodoItem;
