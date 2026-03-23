import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import type { Todo } from '../types';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, direction: 'up' | 'down') => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete, onMove }) => {
  if (todos.length === 0) {
    return <p className="empty-message">할 일이 없습니다. 즐거운 하루 되세요!</p>;
  }

  return (
    <Droppable droppableId="todos">
      {(provided) => (
        <ul 
          className="todo-list"
          {...provided.droppableProps}
          ref={provided.innerRef}
        >
          {todos.map((todo, index) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              index={index}
              onToggle={onToggle}
              onDelete={onDelete}
              onMove={onMove}
            />
          ))}
          {provided.placeholder}
        </ul>
      )}
    </Droppable>
  );
};

export default TodoList;
