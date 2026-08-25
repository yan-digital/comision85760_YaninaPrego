import { faker } from "@faker-js/faker";
import { ORDER_STATUS, ORDER_PRIORITY } from "../constants/index.js";
import mongoose from "mongoose";

export const generateOrderMock = (customerId, storeId) => {
  const items = [
    {
      name: faker.commerce.productName(),
      quantity: faker.number.int({ min: 1, max: 10 }),
      price: faker.number.int({ min: 1000, max: 10000 }),
    },
  ];
  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return {
    customer: customerId,
    store: storeId,
    items,
    deliveryAddress: faker.location.streetAddress(),
    total,
    status: faker.helpers.arrayElement(Object.values(ORDER_STATUS)),
    priority: faker.helpers.arrayElement(Object.values(ORDER_PRIORITY)),
  };
};

export const generateOrderMocks = (quantity, customers = [], stores = []) => {
  const orders = [];
  for (let i = 0; i < quantity; i++) {
    const customerId =
      customers.length > 0
        ? faker.helpers.arrayElement(customers)
        : new mongoose.Types.ObjectId();
    const storeId =
      stores.lenght > 0
        ? faker.helpers.arrayElement(stores)
        : new mongoose.Types.ObjectId();
    orders.push(generateOrderMock(customerId, storeId));
  }
  return orders;
};
