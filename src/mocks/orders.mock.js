import { faker } from "@faker-js/faker";
import mongoose from "mongoose";
import { ORDER_STATUS, ORDER_PRIORITY } from "../constants/index.js";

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

export const generateOrderMocks = (quantity, customers, stores) => {
  const orders = [];
  for (let i = 0; i < quantity; i++) {
    const customerId = faker.helpers.arrayElement(customers);
    const storeId = faker.helpers.arrayElement(stores);
    orders.push(generateOrderMock(customerId, storeId));
  }
  return orders;
};
