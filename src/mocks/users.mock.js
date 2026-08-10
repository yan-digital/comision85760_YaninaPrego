import { faker } from "@faker-js/faker";
import bcrypt from "bcrypt";
import { USER_ROLES } from "../constants/index.js";

const availableRoles = [USER_ROLES.CUSTOMER, USER_ROLES.STORE];

export const generateUserMock = async () => {
  const password = await bcrypt.hash("coder123", 10);
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email().toLowerCase(),
    password,
    role: faker.helpers.arrayElement(availableRoles),
    documents: [],
  };
};

export const generateUserMocks = async (quantity) => {
  return await Promise.all(
    Array.from({ length: quantity }, () => generateUserMock()),
  );
};
