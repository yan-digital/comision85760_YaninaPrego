import OrderModel from "../models/order.model.js";
import UserModel from "../models/user.model.js";
import StoreModel from "../models/store.model.js";

export const ordersRepository = {
  findAll: async () => {
    return await OrderModel.find().populate("customer").populate("store");
  },
  findById: async (id) => {
    return await OrderModel.findById(id).populate("customer").populate("store");
  },
  create: async (orderData) => {
    return await OrderModel.create(orderData);
  },
  updateStatus: async (id, status) => {
    return await OrderModel.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true },
    );
  },
  delete: async (id) => {
    return await OrderModel.findByIdAndDelete(id);
  },
  findByCustomerId: async (customerId) => {
    return await UserModel.findById(id);
  },
  findByStoreId: async (storeId) => {
    return await StoreModel.findById(id);
  },
  insertManyOrders: async (orders) => {
    return await OrderModel.insertMany(orders);
  },
  insertManyUsers: async (users) => {
    return await UserModel.insertMany(users);
  },
  insertManyStores: async (stores) => {
    return await StoreModel.insertMany(stores);
  },
};
