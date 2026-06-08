import {
  createStore,
  getActiveCount,
  getFilteredTodos,
  type Filter,
  type Todo,
} from './store';

const store = createStore();

const input = document.querySelector<HTMLInputElement>('#new-todo-input')!;
const list = document.querySelector<HTMLUListElement>('#todo-list')!;
const emptyState = document.querySelector<HTMLParagraphElement>('#empty-state')!;
const footer = document.querySelector<HTMLElement>('#footer')!;
const activeCount = document.querySelector<HTMLSpanElement>('#active-count')!;
const filterButtons = document.querySelectorAll<HTMLButtonElement>('.filter');

function formatActiveCount(count: number): string {
  return count === 1 ? '1 item ativo' : `${count} itens ativos`;
}

function renderTodoItem(todo: Todo): HTMLLIElement {
  const item = document.createElement('li');
  item.className = `todo-item${todo.completed ? ' completed' : ''}`;
  item.dataset.id = todo.id;

  const toggle = document.createElement('input');
  toggle.type = 'checkbox';
  toggle.className = 'todo-toggle';
  toggle.checked = todo.completed;
  toggle.setAttribute('aria-label', `Alternar tarefa: ${todo.title}`);

  const label = document.createElement('span');
  label.className = 'todo-title';
  label.textContent = todo.title;

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'todo-remove';
  remove.setAttribute('aria-label', `Remover tarefa: ${todo.title}`);
  remove.textContent = 'Remover';

  item.append(toggle, label, remove);
  return item;
}

function render() {
  const { todos, filter } = store.getState();
  const visibleTodos = getFilteredTodos(todos, filter);
  const active = getActiveCount(todos);

  list.replaceChildren(...visibleTodos.map(renderTodoItem));
  emptyState.hidden = visibleTodos.length > 0;
  footer.hidden = todos.length === 0;
  activeCount.textContent = formatActiveCount(active);

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

input.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter') return;
  store.addTodo(input.value);
  input.value = '';
});

list.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  const item = target.closest<HTMLLIElement>('.todo-item');
  if (!item?.dataset.id) return;

  if (target.classList.contains('todo-toggle')) {
    store.toggleTodo(item.dataset.id);
    return;
  }

  if (target.classList.contains('todo-remove')) {
    store.removeTodo(item.dataset.id);
  }
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter as Filter;
    store.setFilter(filter);
  });
});

store.subscribe(render);
render();
