const { Model, DataTypes } = require('sequelize');

// Define the Product model with its attributes 
class Product extends Model {}
Product.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    stockQuantity: { type: DataTypes.INTEGER, allowNull: false },
}, {
    sequelize, // Sequelize instance to connect with the database
    timestamps: true,
    freezeTableNameCount: true
});

// Define the Customer model 
class Customer extends Model {}
Customer.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, unique: true }, // Ensure that each customer' end has a unique Email address 
}, {
    sequelize, // Sequelize instance to connect with the database
    timestamps: true,
    freezeTableNameCount: true
});