import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { CATEGORIES } from "../data/categories";

export const suppliersStore = create(
  devtools(
    (set, get) => ({
      suppliers: [],
      filteredSuppliers: [],
      searchQuery: "",
      selectedCategory: "",
      isModalAddSupplier: false,
      editingSupplier: null,
      isOpenCard: false,

      fetchSuppliers: async () => {
        const res = await fetch("https://ic-bc.onrender.com/api/suppliers");
        const data = await res.json();
        set({ suppliers: data });
        get().filterSuppliers();
      },

      addSuppliers: async (supplier) => {
        const res = await fetch("https://ic-bc.onrender.com/api/suppliers/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(supplier),
        });
        const newSuppliers = await res.json();
        set((state) => ({ suppliers: [...state.suppliers, newSuppliers] }));
        get().filterSuppliers();
      },

      deleteSuppliers: async (id) => {
        await fetch(`https://ic-bc.onrender.com/api/suppliers/${id}`, {
          method: "DELETE",
        });
        set((state) => ({
          suppliers: state.suppliers.filter((s) => s.id !== id),
        }));
        get().filterSuppliers();
      },

      updateSupplier: async (id, newData) => {
        await fetch(`https://ic-bc.onrender.com/api/suppliers/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newData),
        });

        const res = await fetch("https://ic-bc.onrender.com/api/suppliers");
        const data = await res.json();
        set({ suppliers: data });
        get().filterSuppliers();
      },

      setIsModalAddSupplier: (value) => {
        set((state) => ({
          isModalAddSupplier:
            typeof value === "boolean" ? value : !state.isModalAddSupplier,
          editingSupplier: null,
        }));
      },

      setIsModalEditSupplier: async (id, value) => {
        const res = await fetch(`https://ic-bc.onrender.com/api/suppliers/${id}`, {
          method: "GET",
        });
        const editSupplier = await res.json();
        set((state) => ({
          editingSupplier: editSupplier,
          isModalAddSupplier:
            typeof value === "boolean" ? value : !state.isModalAddSupplier,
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
          isOpenCard: state.suppliers.find((s) => s.id === id),
        }));
      },

      closeCard: () => {
        set(() => ({
          isOpenCard: false,
        }));
      },

      setSearchQuery: (query) => {
        set({ searchQuery: query });
        get().filterSuppliers();
      },

      setSelectedCategory: (categoryId) => {
        set({ selectedCategory: categoryId });
        get().filterSuppliers();
      },

      filterSuppliers: () => {
        const { suppliers, searchQuery, selectedCategory } = get();

        const queryLower = (searchQuery || "").toLowerCase().trim();

        let selectedCategoryValue = null;
        if (selectedCategory) {
          const cat = CATEGORIES.find((c) => c.id === selectedCategory);
          selectedCategoryValue = cat ? cat.value : null;
        }

        const filtered = suppliers.filter((s) => {
          let byCategory = true;
          if (selectedCategoryValue) {
            if (Array.isArray(s.categories)) {
              byCategory = s.categories.includes(selectedCategoryValue);
            } else {
              byCategory = false;
            }
          }

          let bySearch = true;
          if (queryLower) {
            const nameMatch = s.name
              ? s.name.toLowerCase().includes(queryLower)
              : false;

            let categoryMatch = false;
            if (Array.isArray(s.categories)) {
              categoryMatch = s.categories.some((catName) =>
                catName.toLowerCase().includes(queryLower),
              );
            }

            bySearch = nameMatch || categoryMatch;
          }

          return byCategory && bySearch;
        });

        set({ filteredSuppliers: filtered });
      },
    }),

    {
      name: "Suppliers Store",
    },
  ),
);
