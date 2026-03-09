import { SupplierBar } from "./SupplierBar/SupplierBar";
import { SupplierItem } from "./SupplierItem/SupplierItem";
import { suppliersStore } from "../../store/store";
import { useEffect } from "react";

export const SupplierList = () => {
  const { filteredSuppliers, fetchSuppliers } = suppliersStore();

  useEffect(() => {
    fetchSuppliers();
  }, [fetchSuppliers]);

  return (
    <div>
      <SupplierBar />
      {filteredSuppliers.map((item) => {
        return (
          <SupplierItem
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
