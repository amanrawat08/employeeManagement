import mongoose from "mongoose";
import Department from "./department.model.js";

const employeeSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Employee name is required"],
            trim: true,
            minlength: 3
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true
        },

        age: {
            type: Number,
            min: 18,
            max: 60
        },

        salary: {
            type: Number,
            required: true,
            min: 0
        },


        department: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Department",
            required: true
        },


        designation: {
            type: String,
            required: true
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true

    }
)

// compund indexing
employeeSchema.index({
    department: 1,
    isActive: 1
})

//salary index
employeeSchema.index({
    salary: -1
});

// recent employee indexing
employeeSchema.index({
    createdAt: -1
})

const Employee = mongoose.model("Employee", employeeSchema);
export default Employee;