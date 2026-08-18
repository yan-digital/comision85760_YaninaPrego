import UserModel from "../models/user.model.js";

export const usersRepository = {
  findAll: async () => {
    return await UserModel.find();
  },
  findById: async (id) => {
    return await UserModel.findById(id);
  },
  create: async (userData) => {
    return UserModel.create(userData);
  },
  update: async (id, updates) => {
    return await UserModel.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
  },
  delete: async (id) => {
    return await UserModel.findByIdAndDelete(id);
  },
  insertManyUsers: async (users) => {
    return await UserModel.insertMany(users);
  },
};
