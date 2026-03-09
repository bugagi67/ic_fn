import { SearchBar } from "../components/SearchBar/SearchBar";
import { CustomerList } from "../customers/CustomerList/CustomersList";
import { AddCustomerModal } from "../customers/AddCustomerModal/AddCustomerModal";
import { CardCustomer } from "../customers/CardCustomer.jsx/CardCustomer";
import { customerStore } from "../store/storeCustomers";

export const CustomersPage = () => {
  const { isModalAddCustomers, isOpenCard } = customerStore();
  return (
    <>
      {isModalAddCustomers && <AddCustomerModal />}
      {isOpenCard && <CardCustomer />}
      <SearchBar />
      <CustomerList />
    </>
  );
};
