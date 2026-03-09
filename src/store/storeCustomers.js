import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { MANAGERS } from "../data/Managers";

export const customerStore = create(
  devtools(
    (set, get) => ({
      customers: [],
      filteredCustomers: [],
      searchQuery: "",
      selectedManager: "",
      isModalAddCustomers: false,
      editingCustomers: null,
      isOpenCard: false,

      fetchCustomers: async () => {
        const res = await fetch("https://ic-bc.onrender.com/api/customers");
        const data = await res.json();
        set({ customers: data });
        get().filterCustomers();
      },

      addCustomers: async (customer) => {
        const res = await fetch("https://ic-bc.onrender.com/api/customers/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(customer),
        });
        const newCustomers = await res.json();
        set((state) => ({ customers: [...state.customers, newCustomers] }));
        get().filterCustomers();
      },

      deleteCustomers: async (id) => {
        await fetch(`https://ic-bc.onrender.com/api/customers/${id}`, {
          method: "DELETE",
        });
        set((state) => ({
          customers: state.customers.filter((s) => s.id !== id),
        }));
        get().filterCustomers();
      },

      updateCustomers: async (id, newData) => {
        await fetch(`https://ic-bc.onrender.com/api/customers/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newData),
        });

        const res = await fetch("https://ic-bc.onrender.com/api/customers");
        const data = await res.json();
        set({ customers: data });
        get().filterCustomers();
      },

      setIsModalAddCustomers: (value) => {
        set((state) => ({
          isModalAddCustomers:
            typeof value === "boolean" ? value : !state.isModalAddCustomers,
          editingCustomers: null,
        }));
      },

      setIsModalEditCustomers: async (id, value) => {
        const res = await fetch(`https://ic-bc.onrender.com/api/customers/${id}`, {
          method: "GET",
        });
        const editCustomers = await res.json();
        set((state) => ({
          editingCustomers: editCustomers,
          isModalAddCustomers:
            typeof value === "boolean" ? value : !state.isModalAddCustomers,
        }));
      },

      addCountEmails: () => {
        set((state) => ({
          countEmails: [...state.countEmails, ""],
        }));
      },

      deleteCountEmails: (id) => {
        set((state) => {
          if (state.countEmails.length === 1) {
            return state.countEmails;
          }
          return {
            countEmails: state.countEmails.filter((_, index) => index !== id),
          };
        });
      },

      addContact: () => {
        set((state) => ({
          countContact: [...state.countContact, ""],
        }));
      },

      deleteContact: (id) => {
        set((state) => {
          if (state.countContact.length === 1) {
            return state.countContact;
          }
          return {
            countContact: state.countContact.filter((_, index) => index !== id),
          };
        });
      },

      openCard: (id) => {
        set((state) => ({
          isOpenCard: state.customers.find((s) => s.id === id),
        }));
      },

      closeCard: () => {
        set(() => ({
          isOpenCard: false,
        }));
      },

      setSearchQueryManager: (query) => {
        set({ searchQuery: query });
        get().filterCustomers();
      },

      setSelectedManager: (categoryId) => {
        set({ selectedManager: categoryId });
        get().filterCustomers();
      },

      filterCustomers: () => {
        const { customers, searchQuery, selectedManager } = get();
        const queryLower = (searchQuery || "").toLowerCase().trim();

        const filtered = customers.filter((customer) => {
          // Фильтр по менеджеру
          let byManager = true;
          if (selectedManager) {
            // Нестрогое сравнение, т.к. selectedManager из select — строка, а activeManager может быть строкой или числом
            byManager = customer.activeManager == selectedManager;
          }

          // Фильтр по поиску (название юрлица или категории товаров)
          let bySearch = true;
          if (queryLower) {
            const nameMatch =
              customer.name?.toLowerCase().includes(queryLower) || false;
            const categoryMatch = Array.isArray(customer.categories)
              ? customer.categories.some((cat) =>
                  cat.toLowerCase().includes(queryLower),
                )
              : false;
            bySearch = nameMatch || categoryMatch;
          }

          return byManager && bySearch;
        });

        set({ filteredCustomers: filtered });
      },
    }),

    {
      name: "Customer Store",
    },
  ),
);
