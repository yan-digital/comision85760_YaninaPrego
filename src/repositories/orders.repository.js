import OrderModel from "../models/order.model.js";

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
  addProof: async (id, proof) => {
    return await OrderModel.findByIdAndUpdate(
      id,
      { proof },
      { new: true, runValidators: true },
    );
  },
  delete: async (id) => {
    return await OrderModel.findByIdAndDelete(id);
  },
  insertManyOrders: async (orders) => {
    return await OrderModel.insertMany(orders);
  },
};
