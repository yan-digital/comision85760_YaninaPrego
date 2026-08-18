import { faker } from "@faker-js/faker";
import bcrypt from "bcrypt";
import { USER_ROLES } from "../constants/index.js";

export const generateUserMock = async (role = USER_ROLES.CUSTOMER) => {
  const password = await bcrypt.hash("coder123", 10);
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email().toLowerCase(),
    password,
    role,
    documents: [],
  };
};

export const generateUserMocks = async (quantity, role) => {
  return await Promise.all(
    Array.from({ length: quantity }, () => generateUserMock(role)),
  );
};
