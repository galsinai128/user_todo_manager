import UsersList from '../../components/UsersList/UsersList';
import TodosList from '../../components/TodosList/TodosList';
import styles from './Home.module.css';

function Home() {
  return (
    <div className={styles.home}>
      <h1 className={styles.title}>Todos Manager</h1>
      <div className={styles.content}>
        <aside className={styles.sidebar}>
          <UsersList />
        </aside>
        <main className={styles.main}>
          <TodosList />
        </main>
      </div>
    </div>
  );
}

export default Home;
