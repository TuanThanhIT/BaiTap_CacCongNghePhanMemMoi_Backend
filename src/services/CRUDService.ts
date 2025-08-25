import db, { User } from "../models";

export type UserPayload = {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
};

const createUser = async (data: UserPayload) => {
  return await User.create(data);
};

const getAllUsers = async () => {
  return await User.findAll({ raw: true });
};

const getUserById = async (id: number) => {
  return await User.findByPk(id, { raw: true });
};

const updateUser = async (id: number, data: UserPayload) => {
  const user = await User.findByPk(id);
  if (!user) return null;
  user.set(data);
  await user.save();
  return user.toJSON();
};

const deleteUser = async (id: number) => {
  return await User.destroy({ where: { id } });
};

export default {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
