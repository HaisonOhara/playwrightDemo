export type Filter = 'all' | 'active' | 'completed';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

const STORAGE_KEY = 'playwright-skills-demo:todos';

export interface AppState {
  todos: Todo[];
  filter: Filter;
}

function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Todo[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTodos(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export function createStore() {
  let state: AppState = {
    todos: loadTodos(),
    filter: 'all',
  };

  const listeners = new Set<() => void>();

  function notify() {
    listeners.forEach((listener) => listener());
  }

  return {
    getState(): AppState {
      return state;
    },

    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },

    addTodo(title: string) {
      const trimmed = title.trim();
      if (!trimmed) return;

      state = {
        ...state,
        todos: [
          ...state.todos,
          { id: crypto.randomUUID(), title: trimmed, completed: false },
        ],
      };
      saveTodos(state.todos);
      notify();
    },

    toggleTodo(id: string) {
      state = {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo,
        ),
      };
      saveTodos(state.todos);
      notify();
    },

    removeTodo(id: string) {
      state = {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== id),
      };
      saveTodos(state.todos);
      notify();
    },

    setFilter(filter: Filter) {
      state = { ...state, filter };
      notify();
    },
  };
}

export type Store = ReturnType<typeof createStore>;

export function getActiveCount(todos: Todo[]): number {
  return todos.filter((todo) => !todo.completed).length;
}

export function getFilteredTodos(todos: Todo[], filter: Filter): Todo[] {
  switch (filter) {
    case 'active':
      return todos.filter((todo) => !todo.completed);
    case 'completed':
      return todos.filter((todo) => todo.completed);
    default:
      return todos;
  }
}
