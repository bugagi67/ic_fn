import styles from "./Header.module.css";
import { useNavigate } from "react-router-dom";

export const Header = () => {
  const navigate = useNavigate();

  const handleClick = (path) => {
    navigate(`/${path}`);
  };

  return (
    <div className={styles.wrapper_header_tabs}>
      <button
        onClick={async (e) => {
          e.preventDefault;
          handleClick("/");
        }}
        on
        className={styles.header_tabs}
      >
        Справочник поставщиков
      </button>
      <button
        onClick={async (e) => {
          e.preventDefault;
          handleClick("customers");
        }}
        className={styles.header_tabs}
      >
        Список клиентов
      </button>
    </div>
  );
};
