import { MANAGERS } from "../../data/Managers";
import { customerStore } from "../../store/storeCustomers";
import styles from "./CustomersSearchBar.module.css";

export const CustomerSearchBar = () => {
  const { setSearchQuery, setSelectedManager } = customerStore();

  return (
    <div className={styles.search_container}>
      <input
        className={styles.search_bar}
        type="text"
        placeholder="Поиск по названию компании или имени менеджера"
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <select
        className={styles.category}
        onChange={(e) => setSelectedManager(e.target.value)}
      >
        <option value="">Менеджер</option>
        {MANAGERS.map((item) => (
          <option key={item.id} value={item.id}>
            {item.value}
          </option>
        ))}
      </select>
    </div>
  );
};
