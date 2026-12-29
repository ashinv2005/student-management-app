import { createStud, deleteStudent, getAll, updateStd } from "../controllers/studController.js";
import express from "express"


const router = express.Router();


router.post("/add",createStud)
router.get("/",getAll)
router.put("/:id",updateStd)
router.delete("/:id",deleteStudent)


export default router