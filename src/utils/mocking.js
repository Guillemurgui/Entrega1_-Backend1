import { faker } from "@faker-js/faker";
import bcrypt from "bcrypt";

export const generateMockUsers = (num) => {
    const users = [];

    for (let i = 0; i < num; i++) {
        users.push({
            _id: faker.database.mongodbObjectId(),
            first_name: faker.person.firstName(),
            last_name: faker.person.lastName(),
            email: faker.internet.email(),
            password: bcrypt.hashSync("coder123", 10),
            role: faker.helpers.arrayElement(["user", "admin"]),
            pets: []
        });
    }

    return users;
};

export const generateMockPets = (num) => {
    const pets = [];

    for (let i = 0; i < num; i++) {
        pets.push({
            _id: faker.database.mongodbObjectId(),
            name: faker.animal.petName(),
            specie: faker.animal.type(),
            adopted: false
        });
    }

    return pets;
};
