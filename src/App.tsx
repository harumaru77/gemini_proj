import { useState, useEffect } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import type { DropResult } from '@hello-pangea/dnd';
import './App.css';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import type { Todo, FilterType } from './types';

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      try {
        return JSON.parse(savedTodos);
      } catch (e) {
        console.error('Failed to parse todos from localStorage', e);
        return [];
      }
    }
    return [];
  });

  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const moveTodo = (id: string, direction: 'up' | 'down') => {
    const index = todos.findIndex((todo) => todo.id === id);
    if (index === -1) return;

    const newTodos = [...todos];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= newTodos.length) return;

    [newTodos[index], newTodos[targetIndex]] = [newTodos[targetIndex], newTodos[index]];
    setTodos(newTodos);
  };

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const items = Array.from(todos);
    const filteredItems = items.filter((todo) => {
      if (filter === 'active') return !todo.completed;
      if (filter === 'completed') return todo.completed;
      return true;
    });

    const [reorderedItem] = filteredItems.splice(result.source.index, 1);
    filteredItems.splice(result.destination.index, 0, reorderedItem);

    // 필터링된 상태에서 재정렬된 리스트를 원본 리스트와 병합
    if (filter === 'all') {
      setTodos(filteredItems);
    } else {
      // 필터링된 항목이 아닌 항목들을 유지하면서 재정렬된 항목들만 교체
      const nonFilteredItems = items.filter((todo) => {
        if (filter === 'active') return todo.completed;
        if (filter === 'completed') return !todo.completed;
        return false;
      });
      
      // 원본의 순서를 어느 정도 유지하면서 병합하는 것은 복잡하므로,
      // 필터링된 상태에서의 드래그는 필터링된 항목들 사이의 순서만 바꿈
      const newTodos: Todo[] = [];
      let filteredIdx = 0;
      let nonFilteredIdx = 0;
      
      // 원래 위치의 속성에 따라 다시 채워넣기 (간단한 구현)
      todos.forEach(todo => {
        const isFiltered = (filter === 'active' && !todo.completed) || (filter === 'completed' && todo.completed);
        if (isFiltered) {
          newTodos.push(filteredItems[filteredIdx++]);
        } else {
          newTodos.push(nonFilteredItems[nonFilteredIdx++]);
        }
      });
      setTodos(newTodos);
    }
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div className="app-container">
      <header>
        <h1>My To-do List</h1>
      </header>
      <main>
        <TodoInput onAdd={addTodo} />
        
        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            전체
          </button>
          <button 
            className={filter === 'active' ? 'active' : ''} 
            onClick={() => setFilter('active')}
          >
            진행 중
          </button>
          <button 
            className={filter === 'completed' ? 'active' : ''} 
            onClick={() => setFilter('completed')}
          >
            완료
          </button>
        </div>

        <DragDropContext onDragEnd={onDragEnd}>
          <TodoList 
            todos={filteredTodos} 
            onToggle={toggleTodo} 
            onDelete={deleteTodo} 
            onMove={moveTodo}
          />
        </DragDropContext>
      </main>
      <footer>
        <p>{todos.filter(t => !t.completed).length}개 남음</p>
      </footer>
    </div>
  );
}

export default App;
