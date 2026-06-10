import express from "express";
import { inputValidation } from "../middlewares/validation.js";
import { receiveMessage, allMessages, updateMessage, deleteMessage, searchCountry } from "../controllers/contactController.js";


const router = express.Router();

router.post("/submit", inputValidation, receiveMessage);

router.get("/contactMessages",allMessages);

router.put("/edit/:id", inputValidation, updateMessage);
router.get("/country", searchCountry )

router.delete("/delete/:id", deleteMessage);
export default router