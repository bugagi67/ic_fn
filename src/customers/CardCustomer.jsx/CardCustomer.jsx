import { customerStore } from "../../store/storeCustomers";
import { getManagerNameById } from "../../utils/getManagerNameById";
import styles from "./CardCustomer.module.css";

export const CardCustomer = () => {
  const { isOpenCard, closeCard } = customerStore();

  const categoryString = Array.isArray(isOpenCard.categories)
    ? isOpenCard.categories.join(" / ")
    : isOpenCard.categories || "";

  const managerName = getManagerNameById(isOpenCard.activeManager);

  return (
    <div className={styles.overlay_card}>
      <div className={styles.wrapper_card}>
        <div className={styles.close_modal} onClick={() => closeCard(false)}>
          ❌
        </div>
        <div className={styles.header_card}>
          <h1>{isOpenCard.name}</h1>
        </div>
        <div>
          <h4>{managerName}</h4>
        </div>
        <div className={styles.categories_card}>
          <h4>Клиент использует</h4>
          <p>{categoryString}</p>
        </div>
        <div className={styles.contacts_card}>
          <h4>Контакты</h4>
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
          <h4>Почта</h4>
          {isOpenCard.email.map((item) => {
            return <a href={`mailto:${item}`}>{item}; </a>;
          })}
        </div>
        <div className="notes">
          <h4>Детали</h4>
          <p>{isOpenCard.notes}</p>
        </div>
        <span>Сайт:</span>{" "}
        <a href={`${isOpenCard.website}`}>{isOpenCard.website}</a>
      </div>
    </div>
  );
};
