import { CustomerBar } from "./CustomerBar/CustomerBar";
import { CustomerItem } from "./CustomerItem/CustomerItem";
import { customerStore } from "../../store/storeCustomers";
import { useEffect } from "react";

export const CustomerList = () => {
  const { filteredCustomers, fetchCustomers } = customerStore();

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  return (
    <div>
      <CustomerBar />
      {filteredCustomers.map((item) => {
        return (
          <CustomerItem
            key={item.id}
            name={item.name}
            category={item.categories}
            id={item.id}
          />
        );
      })}
    </div>
  );
};
