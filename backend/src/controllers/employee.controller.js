import employeeService from "../services/employe.service.js";

// GET: All employees
export const getAllEmployees = async (req, res, next) => {
    try {
        const result = await employeeService.getAllEmployees(req.query);

        res.status(200).json({
            success: true,
            message: "Successfully fetched all employees",
            data: result
        });
    } catch (error) {
        next(error);
    }
};

// GET: Employee by ID
export const getEmployeeByID = async (req, res, next) => {
    try {
        const result = await employeeService.getEmployeeByID(req.params.id);

        res.status(200).json({
            success: true,
            message: "Successfully fetched employee",
            data: result
        });
    } catch (error) {
        next(error);
    }
};

// POST: Create employee
export const createEmployee = async (req, res, next) => {
    try {
        const result = await employeeService.createEmployee(req.body);

        res.status(201).json({
            success: true,
            message: "Employee created successfully",
            data: result
        });
    } catch (error) {
        next(error);
    }
};

// DELETE: Employee
export const deleteEmployee = async (req, res, next) => {
    try {
        const result = await employeeService.deleteEmployee(req.params.id);

        res.status(200).json({
            success: true,
            message: "Employee deleted successfully",
            data: result
        });
    } catch (error) {
        next(error);
    }
};

// PUT: Update employee
export const updateEmployee = async (req, res, next) => {
    try {
        const employee = await employeeService.updateEmployee(
            req.params.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "Employee updated successfully",
            data: employee
        });
    } catch (error) {
        next(error);
    }
};

// PATCH: Partially update employee
export const updateEmployeeField = async (req, res, next) => {
    try {
        const allowedFields = [
            "name",
            "email",
            "department",
            "age",
            "isActive",
            "designation",
            "salary"
        ];

        const updates = Object.keys(req.body);

        if (
            updates.length === 0 ||
            updates.some(field => !allowedFields.includes(field))
        ) {
            throw new AppError("Provide valid employee fields to update", 400);
        }

        const employee = await employeeService.patchEmployee(
            req.params.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "Employee partially updated",
            data: employee
        });
    } catch (error) {
        next(error);
    }
};