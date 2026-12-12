import employeeService from "../services/employe.service.js";

// Get: all Employess
export const getAllEmployees = (req, res) => {
    const result = employeeService.getAllEmployees(req.query);

    res.status(200).json({
        status: true,
        message: "Successfully Fetched all employess",
        data: result
    })
};

// Get:  Employess by id
export const getEmployeeByID = (req, res) => {
    const result = employeeService.getEmployeeByID(req.params.id);

    res.status(200).json({
        status: true,
        message: "Successfully Fetched all employess",
        data: result
    })
};

// post: create Employess
export const createEmployee = (req, res) => {
    const result = employeeService.createEmployee(req.body);


    res.status(201).json({
        status: true,
        message: "Employee created successfully",
        data: result
    })
}
// Delete: delete Employess
export const deleteEmployee = (req, res) => {
    const result = employeeService.deleteEmployee(req.params.id)
    res.status(200).json({
        status: true,
        message: `Employee ${id} deleted successfully`,
        data: result
    })
};
// put: update Employess
export const updateEmployee = (req, res) => {
    const employee = employeeService.updateEmployee(
        req.params.id,
        req.body
    );

    res.status(200).json({
        success: true,
        message: "Employee updated successfully",
        data: employee
    });
};

// Patch: update Employess
export const updateEmployeeField = (req, res) => {
    const allowedFields = ["name", "email", "department"];

    const updates = Object.keys(req.body);

    if (
        updates.length === 0 ||
        updates.some(field => !allowedFields.includes(field))
    ) {
        return res.status(400).json({
            success: false,
            message: "Provide valid employee fields to update"
        });
    }

    const employee = employeeService.patchEmployee(
        req.params.id,
        req.body
    );

    res.status(200).json({
        success: true,
        message: "Employee partially updated",
        data: employee
    });
}