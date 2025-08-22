// src/services/CRUDService.js
const db = require("../../models"); // tự động lấy index.js do sequelize-cli tạo

const createUser = async (data) => {
  return await db.User.create({
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    address: data.address,
  });
};

const getAllUsers = async () => {
  return await db.User.findAll({ raw: true });
};

const getUserById = async (id) => {
  return await db.User.findByPk(id, { raw: true });
};

const updateUser = async (id, data) => {
  const user = await db.User.findByPk(id);
  if (!user) return null;
  user.firstName = data.firstName;
  user.lastName = data.lastName;
  user.email = data.email;
  user.address = data.address;
  await user.save();
  return user.toJSON();
};

const deleteUser = async (id) => {
  return await db.User.destroy({ where: { id } });
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
