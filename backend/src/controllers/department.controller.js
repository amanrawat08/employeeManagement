
import departmentService from "../services/department.service.js";

const departmentController = {

    // POST /api/departments
    async createDepartment(req, res, next) {
        try {
            const department = await departmentService.createDepartment(req.body);

            res.status(201).json({
                success: true,
                message: "Department created successfully",
                data: department
            });
        } catch (error) {
            next(error);
        }
    },

    // GET /api/departments
    async getAllDepartments(req, res, next) {
        try {
            const result = await departmentService.getAllDepartments(req.query);

            res.status(200).json({
                success: true,
                ...result
            });
        } catch (error) {
            next(error);
        }
    },

    // GET /api/departments/:id
    async getDepartmentById(req, res, next) {
        try {
            const department = await departmentService.getDepartmentById(
                req.params.id
            );

            res.status(200).json({
                success: true,
                data: department
            });
        } catch (error) {
            next(error);
        }
    },

    // PUT /api/departments/:id
    async updateDepartment(req, res, next) {
        try {
            const { name, location, budget } = req.body;

            if (!name || !location) {
                throw new Error("Department name and location are required");
            }

            const department = await departmentService.updateDepartment(
                req.params.id,
                { name, location, budget }
            );

            res.status(200).json({
                success: true,
                message: "Department updated successfully",
                data: department
            });
        } catch (error) {
            next(error);
        }
    },

    // DELETE /api/departments/:id
    async deleteDepartment(req, res, next) {
        try {
            const department = await departmentService.deleteDepartment(
                req.params.id
            );

            res.status(200).json({
                success: true,
                message: "Department deleted successfully",
                data: department
            });
        } catch (error) {
            next(error);
        }
    }
};

export default departmentController;
