
import mongoose from "mongoose";
import Department from "../models/department.model.js";
import Employee from "../models/employee.model.js";
import AppError from "../utils/AppError.js";

// Escape special characters in search input
const escapeRegex = (value) => {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

const validateDepartmentId = (id) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new AppError("Invalid department ID", 400);
    }
};

const handleDuplicateError = (error) => {
    if (error.code === 11000) {
        throw new AppError("Department name already exists", 409);
    }
    throw error;
};

const departmentService = {

    // CREATE DEPARTMENT
    async createDepartment(data) {
        try {
            const department = await Department.create({
                name: data.name.trim(),
                location: data.location.trim(),
                budget: data.budget ?? 0
            });

            return department;
        } catch (error) {
            handleDuplicateError(error);
        }
    },

    // GET ALL DEPARTMENTS
    async getAllDepartments(filters = {}) {
        const {
            search,
            page = 1,
            limit = 10
        } = filters;

        const pageNumber = Math.max(1, Number(page) || 1);
        const pageSize = Math.min(100, Math.max(1, Number(limit) || 10));

        const query = {};

        if (search) {
            const searchRegex = new RegExp(
                escapeRegex(search.trim()),
                "i"
            );

            query.$or = [
                { name: searchRegex },
                { location: searchRegex }
            ];
        }

        const [departments, total] = await Promise.all([
            Department.find(query)
                .sort({ createdAt: -1 })
                .skip((pageNumber - 1) * pageSize)
                .limit(pageSize),

            Department.countDocuments(query)
        ]);

        return {
            total,
            page: pageNumber,
            limit: pageSize,
            totalPages: Math.ceil(total / pageSize),
            departments
        };
    },

    // GET DEPARTMENT BY ID
    async getDepartmentById(id) {
        validateDepartmentId(id);

        const department = await Department.findById(id);

        if (!department) {
            throw new AppError("Department not found", 404);
        }

        return department;
    },

    // UPDATE DEPARTMENT
    async updateDepartment(id, data) {
        validateDepartmentId(id);

        try {
            const department = await Department.findById(id);

            if (!department) {
                throw new AppError("Department not found", 404);
            }

            department.name = data.name.trim();
            department.location = data.location.trim();
            department.budget = data.budget ?? department.budget;

            await department.save();

            return department;
        } catch (error) {
            handleDuplicateError(error);
        }
    },

    // DELETE DEPARTMENT
    async deleteDepartment(id) {
        validateDepartmentId(id);

        const department = await Department.findById(id);

        if (!department) {
            throw new AppError("Department not found", 404);
        }

        // Prevent deletion if employees belong to this department
        const hasEmployees = await Employee.exists({
            department: department._id
        });

        if (hasEmployees) {
            throw new AppError(
                "Cannot delete department because employees are assigned to it",
                409
            );
        }

        await Department.findByIdAndDelete(id);

        return department;
    }
};

export default departmentService;
