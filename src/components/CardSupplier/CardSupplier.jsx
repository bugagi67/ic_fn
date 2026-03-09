import { suppliersStore } from "../../store/store";
import styles from "./CardSupplier.module.css";

export const CardSupplier = () => {
  const { isOpenCard, closeCard } = suppliersStore();

  const categoryString = Array.isArray(isOpenCard.categories)
    ? isOpenCard.categories.join(" / ")
    : isOpenCard.categories || "";

  return (
    <div className={styles.overlay_card}>
      <div className={styles.wrapper_card}>
        <div className={styles.close_modal} onClick={() => closeCard(false)}>
          ❌
        </div>
        <div className={styles.header_card}>
          <h1>{isOpenCard.name}</h1>
        </div>
        <div className={styles.categories_card}>
          <h3>Категории</h3>
          <p>{categoryString}</p>
        </div>
        <div className={styles.contacts_card}>
          <h3>Контакты</h3>
          {isOpenCard.phone.map((item) => {
            return (
              <div className={styles.phone_item}>
                <div className={styles.phone_name}>{item.manager}:</div>
                <a href={`tel:${item.phone}`}> {item.phone}</a>
              </div>
            );
          })}
        </div>
        <div className="emails_card">
          <h3>Почта</h3>
          {isOpenCard.email.map((item) => {
            return <a href={`mailto:${item}`}>{item}; </a>;
          })}
        </div>
        <div className="notes">
          <h3>Детали</h3>
          <p>{isOpenCard.notes}</p>
        </div>
        <span>Сайт:</span> <a href={`${isOpenCard.website}`}>{isOpenCard.website}</a>
      </div>
    </div>
  );
};
