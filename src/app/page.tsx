import styles from './page.module.css';
import CalendarLayout from '../components/CalendarLayout';

export default function Home() {
  return (
    <main className={styles.main}>
      <CalendarLayout />
    </main>
  );
}
