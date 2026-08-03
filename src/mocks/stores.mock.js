import { faker } from "@faker-js/faker";

export const generateStoreMock = (ownerId) => {
  return {
    name: faker.company.name(),
    address: faker.location.streetAddress(),
    owner: ownerId,
    isActive: faker.datatype.boolean(),
  };
};

export const generateStoreMocks = (owners) => {
  const stores = [];
  for (const owner of owners) {
    stores.push(generateStoreMock(owner._id));
  }
  return stores;
};
