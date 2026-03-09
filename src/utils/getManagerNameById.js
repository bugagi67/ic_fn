import { MANAGERS } from "../data/managers"

export const getManagerNameById = (managerId) => {
  const manager = MANAGERS.find((m) => m.id === Number(managerId));
  return manager ? manager.value : "";
};
