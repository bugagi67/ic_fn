import { useState } from "react";
import { customerStore } from "../../store/storeCustomers";
import { useEffect } from "react";
import { CATEGORIES } from "../../data/categories";
import { MANAGERS } from "../../data/Managers";
import styles from "./AddCustomerModal.module.css";

export const AddCustomerModal = () => {
  const {
    setIsModalAddCustomers,
    addCustomers,
    editingCustomers,
    updateCustomers,
    setSelectedManager,
  } = customerStore();
  const [activeManager, setActiveManager] = useState("");
  const [name, setName] = useState("");
  const [categories, setCategories] = useState([]);
  const [emails, setEmails] = useState([""]);
  const [contacts, setContacts] = useState([{ manager: "", phone: "" }]);
  const [website, setWebsite] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (editingCustomers) {
      setActiveManager(editingCustomers.activeManager || "");
      setName(editingCustomers.name || "");
      setCategories(editingCustomers.categories || []);
      setEmails(
        editingCustomers.email && editingCustomers.email.length > 0
          ? editingCustomers.email
          : [""],
      );
      setContacts(
        editingCustomers.phone && editingCustomers.phone.length > 0
          ? editingCustomers.phone
          : [{ manager: "", phone: "" }],
      );
      setWebsite(editingCustomers.website || "");
      setNotes(editingCustomers.notes || "");
    } else {
      setActiveManager("");
      setName("");
      setCategories([]);
      setEmails([""]);
      setContacts([{ manager: "", phone: "" }]);
      setWebsite("");
      setNotes("");
    }
  }, [editingCustomers]);

  return (
    <div
      className={styles.overlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setIsModalAddCustomers(false);
        }
      }}
    >
      <div className={styles.wrapper_modal}>
        <div className={styles.header}>
          {editingCustomers === null ? (
            <h1>Добавление клиента</h1>
          ) : (
            <h1>Редактирование клиента</h1>
          )}
          <div
            className={styles.close_modal}
            onClick={() => setIsModalAddCustomers(false)}
          >
            ❌
          </div>
        </div>
        <form className={styles.add_form} action="">
          <select
            className={styles.manager_select}
            value={activeManager}
            onChange={(e) => {
              setActiveManager(e.target.value);
              setSelectedManager(e.target.value);
            }}
          >
            <option value="">Менеджер</option>
            {MANAGERS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.value}
              </option>
            ))}
          </select>
          <label className={styles.label_name} htmlFor="">
            <h2>Введите название юр. лица</h2>
            <input
              className={styles.input_name}
              type="text"
              placeholder="Введите название юр. лица"
              onChange={(e) => setName(e.target.value)}
              value={name}
              required
            />
          </label>
          <div className={styles.label_category} htmlFor="category">
            <h2>Выберите товар категории которые покупает клиент</h2>
            <div className={styles.heap_category}>
              {CATEGORIES.map((item) => {
                return (
                  <label key={item.id} htmlFor={item.id}>
                    <input
                      type="checkbox"
                      name={item.value}
                      id={item.id}
                      checked={categories.includes(item.value)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setCategories([...categories, item.value]);
                        } else {
                          setCategories(
                            categories.filter((c) => c !== item.value),
                          );
                        }
                      }}
                    />
                    {item.value}
                  </label>
                );
              })}
            </div>
          </div>
          <label className={styles.emails_label} htmlFor="">
            {emails.map((value, id) => {
              return (
                <label key={id} className={styles.label_item} id={id}>
                  <input
                    type="email"
                    value={value}
                    onChange={(e) => {
                      const copy = [...emails];
                      copy[id] = e.target.value;
                      setEmails(copy);
                    }}
                    placeholder="Введите адрес электронной почты"
                    required
                  />
                  <svg
                    onClick={() => {
                      setEmails(emails.filter((_, index) => index !== id));
                    }}
                    className={styles.delete_email}
                    xmlns="http://www.w3.org/2000/svg"
                    x="0px"
                    y="0px"
                    width="30"
                    height="30"
                    viewBox="0 0 50 50"
                    fill="currentColor"
                  >
                    <path d="M 21 2 C 19.354545 2 18 3.3545455 18 5 L 18 7 L 10.154297 7 A 1.0001 1.0001 0 0 0 9.984375 6.9863281 A 1.0001 1.0001 0 0 0 9.8398438 7 L 8 7 A 1.0001 1.0001 0 1 0 8 9 L 9 9 L 9 45 C 9 46.645455 10.354545 48 12 48 L 38 48 C 39.645455 48 41 46.645455 41 45 L 41 9 L 42 9 A 1.0001 1.0001 0 1 0 42 7 L 40.167969 7 A 1.0001 1.0001 0 0 0 39.841797 7 L 32 7 L 32 5 C 32 3.3545455 30.645455 2 29 2 L 21 2 z M 21 4 L 29 4 C 29.554545 4 30 4.4454545 30 5 L 30 7 L 20 7 L 20 5 C 20 4.4454545 20.445455 4 21 4 z M 11 9 L 18.832031 9 A 1.0001 1.0001 0 0 0 19.158203 9 L 30.832031 9 A 1.0001 1.0001 0 0 0 31.158203 9 L 39 9 L 39 45 C 39 45.554545 38.554545 46 38 46 L 12 46 C 11.445455 46 11 45.554545 11 45 L 11 9 z M 18.984375 13.986328 A 1.0001 1.0001 0 0 0 18 15 L 18 40 A 1.0001 1.0001 0 1 0 20 40 L 20 15 A 1.0001 1.0001 0 0 0 18.984375 13.986328 z M 24.984375 13.986328 A 1.0001 1.0001 0 0 0 24 15 L 24 40 A 1.0001 1.0001 0 1 0 26 40 L 26 15 A 1.0001 1.0001 0 0 0 24.984375 13.986328 z M 30.984375 13.986328 A 1.0001 1.0001 0 0 0 30 15 L 30 40 A 1.0001 1.0001 0 1 0 32 40 L 32 15 A 1.0001 1.0001 0 0 0 30.984375 13.986328 z"></path>
                  </svg>
                </label>
              );
            })}
            <button
              className={styles.add_email_button}
              type="button"
              onClick={() => setEmails([...emails, ""])}
            >
              Добавить еще 1 адрес электронной почты
            </button>
          </label>
          <label className={styles.web_link} htmlFor="">
            <h2>Добавить ссылку на сайт</h2>
            <input
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </label>
          <label className={styles.contact} htmlFor="">
            <h2>Добавьте контакт</h2>
            {contacts.map((contact, id) => {
              return (
                <label key={id} className={styles.contact_wrapper}>
                  <input
                    type="text"
                    placeholder="Имя контактного лица"
                    value={contact.manager}
                    onChange={(e) => {
                      const copy = [...contacts];
                      copy[id].manager = e.target.value;
                      setContacts(copy);
                    }}
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Номер телефона контактного лица"
                    value={contact.phone}
                    onChange={(e) => {
                      const copy = [...contacts];
                      copy[id].phone = e.target.value;
                      setContacts(copy);
                    }}
                    required
                  />
                  <svg
                    onClick={() => {
                      setContacts(contacts.filter((_, index) => index !== id));
                    }}
                    className={styles.delete_contact}
                    xmlns="http://www.w3.org/2000/svg"
                    x="0px"
                    y="0px"
                    width="30"
                    height="30"
                    viewBox="0 0 50 50"
                    fill="currentColor"
                  >
                    <path d="M 21 2 C 19.354545 2 18 3.3545455 18 5 L 18 7 L 10.154297 7 A 1.0001 1.0001 0 0 0 9.984375 6.9863281 A 1.0001 1.0001 0 0 0 9.8398438 7 L 8 7 A 1.0001 1.0001 0 1 0 8 9 L 9 9 L 9 45 C 9 46.645455 10.354545 48 12 48 L 38 48 C 39.645455 48 41 46.645455 41 45 L 41 9 L 42 9 A 1.0001 1.0001 0 1 0 42 7 L 40.167969 7 A 1.0001 1.0001 0 0 0 39.841797 7 L 32 7 L 32 5 C 32 3.3545455 30.645455 2 29 2 L 21 2 z M 21 4 L 29 4 C 29.554545 4 30 4.4454545 30 5 L 30 7 L 20 7 L 20 5 C 20 4.4454545 20.445455 4 21 4 z M 11 9 L 18.832031 9 A 1.0001 1.0001 0 0 0 19.158203 9 L 30.832031 9 A 1.0001 1.0001 0 0 0 31.158203 9 L 39 9 L 39 45 C 39 45.554545 38.554545 46 38 46 L 12 46 C 11.445455 46 11 45.554545 11 45 L 11 9 z M 18.984375 13.986328 A 1.0001 1.0001 0 0 0 18 15 L 18 40 A 1.0001 1.0001 0 1 0 20 40 L 20 15 A 1.0001 1.0001 0 0 0 18.984375 13.986328 z M 24.984375 13.986328 A 1.0001 1.0001 0 0 0 24 15 L 24 40 A 1.0001 1.0001 0 1 0 26 40 L 26 15 A 1.0001 1.0001 0 0 0 24.984375 13.986328 z M 30.984375 13.986328 A 1.0001 1.0001 0 0 0 30 15 L 30 40 A 1.0001 1.0001 0 1 0 32 40 L 32 15 A 1.0001 1.0001 0 0 0 30.984375 13.986328 z"></path>
                  </svg>
                </label>
              );
            })}
            <button
              onClick={() =>
                setContacts([...contacts, { manager: "", phone: "" }])
              }
              className={styles.add_contact}
              type="button"
            >
              Добавить еще 1 контакт
            </button>
          </label>
          <label className={styles.comments} htmlFor="">
            <h2>Дополнение</h2>
            <textarea
              name=""
              id=""
              rows="5"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>
          </label>
          <button
            className={styles.submit}
            type="submit"
            onClick={(e) => {
              e.preventDefault();
              const supplierData = {
                activeManager,
                name,
                categories,
                email: emails,
                website,
                phone: contacts,
                notes,
              };

              if (editingCustomers === null) {
                console.log("Добавляем нового клиента:", supplierData);
                addCustomers(supplierData);
                setIsModalAddCustomers(false);
              } else {
                console.log(
                  "Обновляем клиента с ID:",
                  editingCustomers.id,
                  supplierData,
                );
                updateCustomers(editingCustomers.id, supplierData);
                setIsModalAddCustomers(false);
              }
            }}
          >
            Сохранить данные клиента
          </button>
        </form>
      </div>
    </div>
  );
};
