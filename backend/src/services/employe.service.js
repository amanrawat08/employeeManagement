import AppError from "../utils/AppError.js";
import Employee from "../models/employee.model.js";
import Department from "../models/department.model.js";
import mongoose from "mongoose";

const employeeService = {

    // Validate employee ID
    validateEmployeeId(id) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new AppError("Invalid employee ID", 400);
        }
    },

    // Validate department ID and check whether it exists
    async validateDepartment(departmentId) {
        if (!mongoose.Types.ObjectId.isValid(departmentId)) {
            throw new AppError("Invalid department ID", 400);
        }

        const department = await Department.findById(departmentId);

        if (!department) {
            throw new AppError("Department not found", 404);
        }

        return department;
    },

    // Create employee
    async createEmployee(data) {
        const email = data.email.trim().toLowerCase();

        await this.validateDepartment(data.department);

        const checkexisting = await Employee.findOne({ email });

        if (checkexisting) {
            throw new AppError("Employee email already exists", 409);
        }

        const employee = await Employee.create({
            name: data.name,
            email,
            department: data.department,
            age: data.age,
            isActive: data.isActive ?? true,
            designation: data.designation,
            salary: data.salary
        });

        return employee.populate("department", "name location");
    },

    // Get all employees
    async getAllEmployees(filters = {}) {
        const { department, search, page = 1, limit = 10 } = filters;

        const pageNumber = Math.max(1, Number(page) || 1);
        const pageSize = Math.min(100, Math.max(1, Number(limit) || 10));

        const query = {};

        // Department filter now uses ObjectId
        if (department) {
            await this.validateDepartment(department);
            query.department = department;
        }

        // Search by employee name
        if (search) {
            const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            query.name = {
                $regex: escapedSearch,
                $options: "i"
            };
        }

        const [employees, total] = await Promise.all([
            Employee.find(query)
                .populate("department", "name location")
                .sort({ createdAt: -1 })
                .skip((pageNumber - 1) * pageSize)
                .limit(pageSize),

            Employee.countDocuments(query)
        ]);

        return {
            total,
            page: pageNumber,
            limit: pageSize,
            totalPages: Math.ceil(total / pageSize),
            employees
        };
    },

    // Get employee by ID
    async getEmployeeByID(id) {
        this.validateEmployeeId(id);

        const employee = await Employee.findById(id)
            .populate("department", "name location");

        if (!employee) {
            throw new AppError("Employee not found", 404);
        }

        return employee;
    },

    // PUT: Update employee
    async updateEmployee(id, data) {
        this.validateEmployeeId(id);

        const employee = await this.getEmployeeByID(id);

        const email = data.email.trim().toLowerCase();

        await this.validateDepartment(data.department);

        const duplicateEmail = await Employee.findOne({
            email,
            _id: { $ne: id }
        });

        if (duplicateEmail) {
            throw new AppError("Employee email already exists", 409);
        }

        employee.name = data.name;
        employee.email = email;
        employee.department = data.department;
        employee.age = data.age;
        employee.isActive = data.isActive ?? true;
        employee.designation = data.designation;
        employee.salary = data.salary;

        await employee.save();

        return employee.populate("department", "name location");
    },

    // PATCH: Partially update employee
    async patchEmployee(id, data) {
        this.validateEmployeeId(id);

        const employee = await Employee.findById(id);

        if (!employee) {
            throw new AppError("Employee not found", 404);
        }

        const allowedFields = [
            "name",
            "email",
            "department",
            "age",
            "isActive",
            "designation",
            "salary"
        ];

        const updates = Object.keys(data);

        if (
            updates.length === 0 ||
            updates.some(field => !allowedFields.includes(field))
        ) {
            throw new AppError("Invalid employee fields", 400);
        }

        if (data.email !== undefined) {
            const email = data.email.trim().toLowerCase();

            const duplicateEmail = await Employee.findOne({
                email,
                _id: { $ne: id }
            });

            if (duplicateEmail) {
                throw new AppError("Employee email already exists", 409);
            }

            data.email = email;
        }

        if (data.department !== undefined) {
            await this.validateDepartment(data.department);
        }

        Object.assign(employee, data);

        await employee.save();

        return employee.populate("department", "name location");
    },

    // Delete employee
    async deleteEmployee(id) {
        this.validateEmployeeId(id);

        const employee = await Employee.findByIdAndDelete(id);

        if (!employee) {
            throw new AppError("Employee not found", 404);
        }

        return employee;
    }
};

export default employeeService;