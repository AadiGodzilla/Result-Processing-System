import {
    DataTypes,
    Model,
    type CreationOptional,
    type InferAttributes,
    type InferCreationAttributes,
} from "sequelize";
import sequelize from "../config/Database.js";

export default class Result extends Model<
    InferAttributes<Result>,
    InferCreationAttributes<Result>
> {
    declare subjectCode: string;
    declare marks: string;
    declare symbolNo: number;
    declare semester: number;
}

Result.init(
    {
        semester: {
            type: DataTypes.VIRTUAL,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Semester cannot be null",
                },
                notEmpty: {
                    msg: "Semester cannot be empty",
                },
                isInt: {
                    msg: "Semester must be an integer",
                },
                min: {
                    args: [1],
                    msg: "Semester cannot be less than 1",
                },
            },
        },
        subjectCode: {
            type: DataTypes.STRING,
            allowNull: false,
            primaryKey: true,
            validate: {
                notNull: {
                    msg: "Marks cannot be null",
                },
                notEmpty: {
                    msg: "Marks cannot be empty",
                },
            },
        },
        marks: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Marks cannot be null",
                },
                notEmpty: {
                    msg: "Marks cannot be empty",
                },
                isInt: {
                    msg: "Marks must be an integer",
                },
                min: {
                    args: [0],
                    msg: "Marks cannot be less than 0",
                },
                max: {
                    args: [100],
                    msg: "Marks cannot be more than 100",
                },
            },
        },
        symbolNo: {
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true,
            validate: {
                notNull: {
                    msg: "Symbol No. cannot be null",
                },
                notEmpty: {
                    msg: "Symbol No. cannot be empty",
                },
                isInt: {
                    msg: "Symbol No. must be an integer",
                },
                min: {
                    args: [0],
                    msg: "Symbol No. cannot be negative",
                },
            },
        },
    },
    {
        sequelize,
        timestamps: false,
        tableName: "results",
    },
);
