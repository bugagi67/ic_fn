import { customerStore } from "../../../store/storeCustomers";
import styles from "./CustomerBar.module.css";

export const CustomerBar = () => {
  const { setIsModalAddCustomers } = customerStore();

  const handleClick = () => {
    setIsModalAddCustomers(true);
    console.log(true)
  };

  return (
    <div style={{ display: "flex", justifyContent: "start" }}>
      <button onClick={handleClick} className={styles.button_add}>
        + Добавить компанию 
      </button>
    </div>
  );
};
