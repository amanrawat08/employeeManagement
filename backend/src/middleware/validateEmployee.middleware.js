
const fields = ["name", "email", "department"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateEmployee = (req, res, next) => {
    const { email, name, department } = req.body || {};

    if (!email || !name || !department) {
        return res.status(400).json({
            success: false,
            message: "Name, email and department are required"
        });
    }

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof department !== "string"
    ) {
        return res.status(400).json({
            success: false,
            message: "Employee fields must be strings"
        });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid email address"
        });
    }

    next();
}

export default validateEmployee;