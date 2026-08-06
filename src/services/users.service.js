import { usersRepository } from "../repositories/users.repository.js";
import { USER_ROLES } from "../constants/index.js";

export const usersService = {
  getUsers: async () => {
    return await usersRepository.findAll();
  },
  getUserById: async (id) => {
    const user = await usersRepository.findById(id);
    if (!user) {
      throw new Error("Usuario no encontrado");
      error.statusCode = 404;
      throw error;
    }
    return user;
  },
  createUser: async (userData) => {
    const { firstName, lastName, email, password, role } = userData;
    if (!firstName || !lastName || !email || !password) {
      const error = new Error("Datos incompletos para crear el usuario");
      error.statusCode = 400;
      throw error;
    }
    const validRoles = Object.values(USER_ROLES);

    if (role && !validRoles.includes(role)) {
      const error = new Error("Rol inválido");
      error.statusCode = 400;
      throw error;
    }
    return usersRepository.create(userData);
  },
  updateUser: async (id, updates) => {
    const user = await usersRepository.findById(id, updates);
    if (!user) {
      const error = new Error("Usuario no encontrado");
      error.statusCode = 404;
      throw error;
    }
    return user;
  },
  deleteUser: async (id) => {
    const user = await usersRepository.delete(id);
    if (!user) {
      const error = new Error("Usuario no encontrado");
      error.statusCode = 404;
      throw error;
    }
    return user;
  },
};
