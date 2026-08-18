import StoreModel from "../models/store.model.js";

export const storesRepository = {
  findAll: async () => {
    return await StoreModel.find();
  },
  findById: async (id) => {
    return await StoreModel.findById(id);
  },
  create: async (storeData) => {
    return StoreModel.create(storeData);
  },
  update: async (id, updates) => {
    return await StoreModel.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
  },
  delete: async (id) => {
    return await StoreModel.findByIdAndDelete(id);
  },
  insertManyStores: async (stores) => {
    return await StoreModel.insertMany(stores);
  },
};
