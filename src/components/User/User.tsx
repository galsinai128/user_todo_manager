import type { User as UserType } from '../../types/user';
import styles from './User.module.css';

interface UserProps {
  user: UserType;
  isSelected: boolean;
  onShowTodos: (userId: number) => void;
}

function User({ user, isSelected, onShowTodos }: UserProps) {
  return (
    <div className={`${styles.user} ${isSelected ? styles.selected : ''}`}>
      <p className={styles.username}>@{user.username}</p>
      <h2 className={styles.name}>{user.name}</h2>
      <button 
        className={styles.showTodosButton}
        onClick={() => onShowTodos(user.id)}
      >
        Show TODOs
      </button>
    </div>
  );
}

export default User;
