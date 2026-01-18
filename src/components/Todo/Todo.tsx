import type { Todo as TodoType } from '../../types/todo';
import styles from './Todo.module.css';

interface TodoProps {
  todo: TodoType;
  onToggle: (todoId: number) => void;
}

function Todo({ todo, onToggle }: TodoProps) {
  return (
    <div className={styles.todo}>
      <input 
        type="checkbox" 
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className={styles.checkbox}
      />
      <span className={`${styles.title} ${todo.completed ? styles.completed : ''}`}>
        {todo.title}
      </span>
    </div>
  );
}

export default Todo;
