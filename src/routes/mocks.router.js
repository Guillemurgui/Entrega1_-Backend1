import { Router } from "express";
import { generateMockUsers, generateMockPets } from "../utils/mocking.js";
import UserModel from "../models/user.model.js";
import PetModel from "../models/pet.model.js";

const router = Router();

// GET: /api/mocks/mockingpets
router.get("/mockingpets", (req, res) => {
    const pets = generateMockPets(30); 
    res.send({ status: "success", pets });
});

// GET: /api/mocks/mockingusers
router.get("/mockingusers", (req, res) => {
    const users = generateMockUsers(50);
    res.send({ status: "success", users });
});

// POST: /api/mocks/generateData
router.post("/generateData", async (req, res) => {
    try {
        const { users = 0, pets = 0 } = req.body;

        const generatedUsers = generateMockUsers(users);
        const generatedPets = generateMockPets(pets);

        await UserModel.insertMany(generatedUsers);
        await PetModel.insertMany(generatedPets);

        res.send({
            status: "success",
            insertedUsers: generatedUsers.length,
            insertedPets: generatedPets.length
        });
    } catch (error) {
        res.status(500).send({ status: "error", error });
    }
});

export default router;
