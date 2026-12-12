import express, { Router } from "express";
import { createEmployee, deleteEmployee, getAllEmployees, getEmployeeByID, updateEmployee, updateEmployeeField } from "../controllers/employee.controller.js";
import validateEmployee from "../middleware/validateEmployee.middleware.js";

const router = express.Router();

// Get: all Employess
router.get("/", getAllEmployees)
// Get:  Employess by id
router.get("/:id", getEmployeeByID)

// post: create Employess
router.post("/", validateEmployee ,createEmployee)

// Delete: delete Employess
router.delete("/:id", deleteEmployee)

// put: update Employess
router.put("/:id", validateEmployee,updateEmployee)

// Patch: update Employess
router.patch("/:id",updateEmployeeField);


export default router;