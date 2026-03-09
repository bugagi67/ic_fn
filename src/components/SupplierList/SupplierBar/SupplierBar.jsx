import { suppliersStore } from "../../../store/store";
import styles from "./SupplierBar.module.css";

export const SupplierBar = () => {
  const { setIsModalAddSupplier } = suppliersStore();

  const handleClick = () => {
    setIsModalAddSupplier(true);
  };

  return (
    <div style={{ display: "flex", justifyContent: "start" }}>
      <button onClick={handleClick} className={styles.button_add}>
        + Добавить поставщика
      </button>
    </div>
  );
};
