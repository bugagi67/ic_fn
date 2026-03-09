import { CATEGORIES } from "../../data/categories";
import { suppliersStore } from "../../store/store";
import { customerStore } from "../../store/storeCustomers";
import { useLocation } from "react-router-dom";
import { MANAGERS } from "../../data/Managers";
import styles from "./SearchBar.module.css";

export const SearchBar = () => {
  const { setSearchQuery, setSelectedCategory } = suppliersStore();
  const { setSearchQueryManager, setSelectedManager } = customerStore();
  const location = useLocation();

  const option = location.pathname.includes("/customers")
    ? MANAGERS
    : CATEGORIES;

  return (
    <div className={styles.search_container}>
      <input
        className={styles.search_bar}
        type="text"
        placeholder={
          location.pathname === "/"
            ? "Поиск по названию или категории"
            : "Поиск по названию"
        }
        onChange={(e) => {
          if (location.pathname === "/") {
            setSearchQuery(e.target.value);
          } else if (location.pathname.includes("/customers")) {  // исправлено
            setSearchQueryManager(e.target.value);
          }
        }}
      />

      <select
        className={styles.category}
        onChange={(e) => {
          if (location.pathname === "/") {
            setSelectedCategory(e.target.value);
          } else if (location.pathname.includes("/customers")) {  // исправлено
            setSelectedManager(e.target.value);
          }
        }}
      >
        <option value="">
          {location.pathname === "/" ? "Все категории" : "Все менеджеры"}
        </option>
        {option.map((item) => (
          <option key={item.id} value={item.id}>
            {item.value}
          </option>
        ))}
      </select>
    </div>
  );
};