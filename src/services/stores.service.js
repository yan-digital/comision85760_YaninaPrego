import { storesRepository } from "../repositories/stores.repository.js";
import { USER_ROLES } from "../constants/index.js";

export const storesService = {
  getStores: async () => {
    return storesRepository.findAll();
  },
  getStoreById: async (id) => {
    const store = await storesRepository.findById(id);
    if (!store) {
      const error = new Error("Tienda no encontrada");
      error.statusCode = 404;
      throw error;
    }
    return store;
  },
  createStore: async (storeData) => {
    const { name, address, owner } = storeData;
    if (!name || !address || !owner) {
      const error = new Error("Datos incompletos para crear la tienda");
      error.statusCode = 400;
      throw error;
    }
    const user = await storesRepository.findOwnerById(owner);
    if (!user) {
      const error = new Error("Propietario no encontrado");
      error.statusCode = 404;
      throw error;
    }
    if (user.role !== USER_ROLES.STORE) {
      const error = new Error("El propietario debe tener el rol de tienda");
      error.statusCode = 400;
      throw error;
    }
    return storesRepository.create(storeData);
  },
  updateStore: async (id, storeData) => {
    const store = await storesRepository.update(id, updates);
    if (!store) {
      const error = new Error("Tienda no encontrada");
      error.statusCode = 404;
      throw error;
    }
    return store;
  },
  deleteStore: async (id) => {
    const store = await storesRepository.delete(id);
    if (!store) {
      const error = new Error("Tienda no encontrada");
      error.statusCode = 404;
      throw error;
    }
    return store;
  },
};
