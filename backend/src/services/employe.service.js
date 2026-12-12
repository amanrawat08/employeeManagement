
import AppError from "../utils/appError.js";

let employees = [
    {
        id: "101",
        name: "Aman Rawat",
        email: "aman@example.com",
        department: "IT"
    },
    {
        id: "102",
        name: "Rahul Sharma",
        email: "rahul@example.com",
        department: "HR"
    },
    {
        id: "103",
        name: "Rahul Sharma",
        email: "ar7541147@gmail.com",
        department: "HR"
    }
];


const employeeService = {
    // Get all employee
    getAllEmployees(filters = {}) {
        let results = [...employees];

        const { department, search, page = 1, limit = 10 } = filters;

        if (department) {
            results = results.filter(emp => emp.department.toLocaleLowerCase() === department.toLocaleLowerCase());
        }

        if (search) {
            results = results.filter(emp => emp.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())
            );
        }

        const pageNumber = Math.max(1, Number(page) || 1);
        const pageSize = Math.min(100, Math.max(1, Number(limit) || 10));

        const startIndex = (pageNumber - 1) * pageSize;

        return {
            total: results.length,
            page: pageNumber,
            limit: pageSize,
            employees: results.slice(startIndex, startIndex + pageSize)
        }

    },

    // Get empl by id
    getEmployeeByID(id) {
        const existingEmp = employees.find(emp => emp.id == id);

        if (!existingEmp) {
            throw new AppError("Employee not found",404);
        }

        return existingEmp;
    },

    // create employee
    createEmployee(data) {

        const checkexisting = employees.find(emp => emp.email.toLowerCase() === data.email.toLowerCase());

        if (checkexisting) {
            throw new AppError("Employee email already exist", 409);
        }
        const employee = {
            id: String(Date.now()),
            name: data.name,
            email: data.email,
            department: data.department
        };

        employees.push(employee);
        return employee;
    },

    //update employee
    updateEmployee(id, data) {
        const employee = this.getEmployeeByID(id);

        const duplicateEmail = employees.find(emp => emp.email.toLowerCase() === data.email.trim().toLowerCase() && id != emp.id);

        if (duplicateEmail) {
            throw new AppError("Employee email already exists", 409);
        }
        employee.name = data.name;
        employee.email = data.email;
        employee.department = data.department;

        return employee;
    },

    // Partially update employee
    patchEmployee(id, data) {
        const employee = this.getEmployeeById(id);

        if (data.email) {
            const duplicateEmail = employees.find(
                emp =>
                    emp.email.toLowerCase() === data.email.toLowerCase() &&
                    emp.id !== id
            );

            if (duplicateEmail) {
                throw new AppError("Employee email already exists", 409);
            }
        }

        Object.assign(employee, data);

        return employee;
    },

    // Delete employee
    deleteEmployee(id) {
        const employee = this.getEmployeeById(id);

        employees = employees.filter(emp => emp.id !== id);

        return employee;
    }
}

export default employeeService;