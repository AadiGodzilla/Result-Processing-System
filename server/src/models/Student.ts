import {
    DataTypes,
    Model,
    type InferAttributes,
    type InferCreationAttributes,
} from "sequelize";
import Program from "../utils/Program.js";
import sequelize from "../config/Database.js";

export default class Student extends Model<
    InferAttributes<Student>,
    InferCreationAttributes<Student>
> {
    declare symbolNo: number;
    declare name: string;
    declare semester: number;
    declare program: Program;
    declare batch: number;
    declare dob: Date;
    declare tuid: string;
    declare email: string;
    declare fatherName: string;
    declare motherName: string;
    declare mobileNumber: number;
    declare address: string;
}

Student.init(
    {
        symbolNo: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
            validate: {
                notEmpty: {
                    msg: "Symbol No cannot be empty",
                },
                isInt: {
                    msg: "Symbol No must be in integer",
                },
            },
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Student Name cannot be null",
                },
                notEmpty: {
                    msg: "Student Name cannot be empty",
                },
                isAlphaWithSpaces(value: string) {
                    if (!/^[a-zA-Z\s]+$/.test(value)) {
                        throw new Error(
                            "Student Name cannot contain numeric or special characters(except whitespace)",
                        );
                    }
                },
                notOnlySpaces(value: string) {
                    if (value.trim().length === 0) {
                        throw new Error(
                            "Student Name field cannot contain only whitespaces.",
                        );
                    }
                },
            },
        },
        semester: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Semester cannot be null",
                },
                notEmpty: {
                    msg: "Semester cannot be empty",
                },
                min: {
                    args: [1],
                    msg: "Semester cannot be less then 0",
                },
            },
        },
        program: {
            type: DataTypes.ENUM(...Object.values(Program)),
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Program cannot be null",
                },
                notEmpty: {
                    msg: "Program cannot be empty",
                },
            },
        },
        batch: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                notEmpty: {
                    msg: "Batch cannot be empty",
                },
                isInt: {
                    msg: "Batch must be in numbers",
                },
            },
        },
        dob: {
            type: DataTypes.DATEONLY,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Date of Birth cannot be null",
                },
                notEmpty: {
                    msg: "Date of Birth cannot be empty",
                },
                isDate: {
                    args: true,
                    msg: "Date of Birth must be in proper date format",
                },
                isValidBirthDate(value: string) {
                    const today = new Date();
                    const birthDate = new Date(value);

                    if (birthDate > today) {
                        throw new Error(
                            "Date of Birth cannot be in the future",
                        );
                    }

                    const age =
                        today.getFullYear() -
                        birthDate.getFullYear() -
                        (today <
                        new Date(
                            today.getFullYear(),
                            birthDate.getMonth(),
                            birthDate.getDate(),
                        )
                            ? 1
                            : 0);

                    if (age < 18) {
                        throw new Error(
                            "Student must be at least 18 years old",
                        );
                    }
                },
            },
        },
        tuid: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                notNull: {
                    msg: "TU Registration ID cannot be empty",
                },
                notEmpty: {
                    msg: "TU Registration ID cannot be empty",
                },
            },
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                notNull: {
                    msg: "Student's Email cannot be null",
                },
                notEmpty: {
                    msg: "Student's Email cannot be empty",
                },
                isEmail: {
                    msg: "Invalid Email Format",
                },
            },
        },
        fatherName: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Father's Name cannot be empty",
                },
                notEmpty: {
                    msg: "Father's Name cannot be empty",
                },
                isString(value: string) {
                    if (/\d/.test(value))
                        throw new Error("Father's Name cannot contain digits");
                },
            },
        },
        motherName: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Mother's Name cannot be empty",
                },
                notEmpty: {
                    msg: "Mother's Name cannot be empty",
                },
                isString(value: string) {
                    if (/\d/.test(value))
                        throw new Error("Mother's Name cannot contain digits");
                },
            },
        },
        mobileNumber: {
            type: DataTypes.BIGINT,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Mobile Number cannot be null",
                },
                notEmpty: {
                    msg: "Mobile Number cannot be empty",
                },
                isNumeric: {
                    msg: "Mobile Number must be numeric",
                },
                len: {
                    args: [10, 10],
                    msg: "Mobile Number must be 10 digits",
                },
            },
        },
        address: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Address cannot be empty",
                },
                notEmpty: {
                    msg: "Address cannot be empty",
                },
                isAlphanumeric: {
                    msg: "Address must be alpha numeric",
                },
            },
        },
    },
    {
        sequelize,
        timestamps: false,
    },
);
