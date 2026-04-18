import {
    DataTypes,
    Model,
    type InferAttributes,
    type InferCreationAttributes,
} from "sequelize";
import sequelize from "../config/Database.js";
import { PasswordHasher } from "../utils/Encrypt.js";

export enum UserStatus {
    SUPER = "SUPER",
    ADMIN = "ADMIN",
    STUDENT = "STUDENT",
}

export default class User extends Model<
    InferAttributes<User>,
    InferCreationAttributes<User>
> {
    declare id?: number;
    declare email: string;
    declare fullname: string;
    declare passwordHash?: string;
    declare passwordPlain: string;
    declare type: UserStatus;
}

User.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
            autoIncrement: true,
        },
        email: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Email cannot be null",
                },
                notEmpty: {
                    msg: "Email cannot be empty",
                },
                isEmail: {
                    msg: "Invalid E-mail format",
                },
            },
        },

        passwordPlain: {
            type: DataTypes.VIRTUAL,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Password cannot be null",
                },
                notEmpty: {
                    msg: "Password cannot be empty",
                },
                len: {
                    args: [8, 255],
                    msg: "Password must be more than 8 characters",
                },
                is: {
                    args: /^\S+$/,
                    msg: "Whitespaces are not allowed.",
                },
            },
        },
        passwordHash: {
            type: DataTypes.STRING,
            // validate: {
            //     notNull: {
            //         msg: "Hash cannot be null",
            //     },
            //     notEmpty: {
            //         msg: "Hash cannot be empty",
            //     },
            // },
        },
        type: {
            type: DataTypes.ENUM(...Object.values(UserStatus)),
            allowNull: false,
            validate: {
                notNull: {
                    msg: "Status cannot be null",
                },
                notEmpty: {
                    msg: "Status cannot be empty",
                },
            },
        },
        fullname: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notNull: { msg: "Full name cannot be null" },
                notEmpty: { msg: "Full name cannot be empty" },
            },
        },
    },
    {
        sequelize,
        tableName: "users",
        timestamps: false,
        hooks: {
            beforeCreate: async (user: User) => {
                user.passwordHash = PasswordHasher(user.passwordPlain);
            },

            beforeUpdate: async (user: User) => {
                if (user.changed("passwordPlain"))
                    user.passwordHash = PasswordHasher(user.passwordPlain);
            },
        },
    },
);
