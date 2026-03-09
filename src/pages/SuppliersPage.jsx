import { SearchBar } from "../components/SearchBar/SearchBar";
import { SupplierList } from "../components/SupplierList/SupplierList";
import { AddSupplierModal } from "../components/AddSupplierModal/AddSupplierModal";
import { CardSupplier } from "../components/CardSupplier/CardSupplier";
import { suppliersStore } from "../store/store";

export const SuppliersPage = () => {
  const { isModalAddSupplier, isOpenCard } = suppliersStore();

  return (
    <>
      {isModalAddSupplier && <AddSupplierModal />}
      {isOpenCard && <CardSupplier />}
      <SearchBar />
      <SupplierList />
    </>
  );
};
