import {
    DataTypes,
    Model,
    type InferAttributes,
    type InferCreationAttributes,
} from "sequelize";
import Program from "../utils/Program.js";
import sequelize from "../config/Database.js";

export default class Subject extends Model<
    InferAttributes<Subject>,
    InferCreationAttributes<Subject>
> {
    declare subjectCode: string;
    declare subjectName: string;
    declare creditHour: number;
    declare program: Program;
    declare semester: number;
}

Subject.init(
    {
        subjectCode: {
            type: DataTypes.STRING,
            primaryKey: true,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Subject Code cannot be null",
                },
                notEmpty: {
                    msg: "Subject Code cannot be empty",
                },
                is: {
                    args: ["^\\S+$", "i"],
                    msg: "Subject Code cannot contains whitespace",
                },
            },
        },
        subjectName: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Subject Name cannot be null",
                },
                notEmpty: {
                    msg: "Subject Name cannot be empty",
                },
            },
        },
        creditHour: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Credit Hour cannot be null",
                },
                notEmpty: {
                    msg: "Credit Hour cannot be empty",
                },
                isInt: {
                    msg: "Credit Hour must be an integer",
                },
                min: {
                    args: [1],
                    msg: "Credit Hour must be above 0",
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
                    msg: "Semester cannot be null",
                },
            },
        },
    },
    {
        sequelize,
        timestamps: false,
        tableName: "subjects",
    },
);
