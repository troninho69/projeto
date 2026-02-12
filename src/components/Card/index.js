import styles from "./Card.module.css";

export default function Card({ titulo, description }) {
  return (
    <div className={styles.cards}>
      <div className={styles.spam}>
        <span>📖</span>
        <p>Iniciante</p>
      </div>
    
      <h1>{titulo}</h1>
      <p>{description}</p>
      <button>comprar</button>
    </div>
  );
}
