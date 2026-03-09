export const routes = [
  {
    path: "/",
    lazy: async () => {
      const { MainLayout } = await import("../layouts/MainLayout");
      return { Component: MainLayout };
    },
    children: [
      {
        index: true,
        lazy: async () => {
          const { SuppliersPage } = await import("../../pages/SuppliersPage");
          return { Component: SuppliersPage };
        },
      },
      {
        path: "customers",
        lazy: async () => {
          const { CustomersPage } = await import("../../pages/CusttomersPage");
          return { Component: CustomersPage };
        },
      },
    ],
  },
];
