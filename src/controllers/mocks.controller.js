import { generateUserMocks } from "../mocks/users.mock.js";
import { generateOrderMocks } from "../mocks/orders.mock.js";
import { generateStoreMocks } from "../mocks/stores.mock.js";
import { ordersRepository } from "../repositories/orders.repository.js";
import { usersRepository } from "../repositories/users.repository.js";
import { storesRepository } from "../repositories/stores.repository.js";
import { USER_ROLES } from "../constants/index.js";
import logger from "../config/logger.js";

export const generateData = async (req, res) => {
  try {
    const { users = 10, stores = 5, orders = 20 } = req.body;

    if (
      !Number.isInteger(users) ||
      !Number.isInteger(stores) ||
      !Number.isInteger(orders) ||
      users < 1 ||
      stores < 1 ||
      orders < 1
    ) {
      logger.warning(
        `Cantidades inválidas para generación de mocks: users= ${users}, stores= ${stores}, orders= ${orders}`,
      );

      return res.status(400).json({
        status: "error",
        message:
          "Las cantidades de usuarios, tiendas y pedidos deben ser números enteros positivos",
      });
    }

    logger.info(
      `Generación de datos mocks iniciada: ${users} usuarios, ${stores} tiendas y ${orders} pedidos`,
    );

    const mockCustomers = await generateUserMocks(users, USER_ROLES.CUSTOMER);
    const mockOwners = await generateUserMocks(stores, USER_ROLES.STORE);
    const mockUsers = [...mockCustomers, ...mockOwners];

    const createdUsers = await usersRepository.insertManyUsers(mockUsers);

    //filtros por usuarios owners y tipo tienda
    const owners = createdUsers.filter(
      (user) => user.role === USER_ROLES.STORE,
    );
    const customers = createdUsers.filter(
      (user) => user.role === USER_ROLES.CUSTOMER,
    );

    const mockStores = generateStoreMocks(owners);
    const createdStores = await storesRepository.insertManyStores(mockStores);

    const mockOrders = generateOrderMocks(orders, customers, createdStores);
    const createdOrders = await ordersRepository.insertManyOrders(mockOrders);

    logger.info(
      `Datos mock generados correctamente: ${createdUsers.length} usuarios, ${createdOrders.length} pedidos y ${createdStores.length} tiendas`,
    );

    res.status(200).json({
      status: "success",
      payload: {
        users: createdUsers.length,
        stores: createdStores.length,
        orders: createdOrders.length,
      },
    });
  } catch (error) {
    logger.error(`Error generating data: ${error.message}`);
    res.status(500).json({ status: "error", message: error.message });
  }
};
