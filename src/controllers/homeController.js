// src/controllers/homeController.js
const CRUDService = require("../services/CRUDService");

const getHomePage = (req, res) => {
  res.render("crud"); // form tạo user
};

const getCRUD = (req, res) => {
  res.render("crud");
};

const createUser = async (req, res) => {
  try {
    await CRUDService.createUser(req.body);
    res.redirect("/users");
  } catch (e) {
    res.status(500).send(e.message);
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await CRUDService.getAllUsers();
    res.render("users/findAllUser", { users });
  } catch (e) {
    res.status(500).send(e.message);
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await CRUDService.getUserById(req.params.id);
    if (!user) return res.status(404).send("User not found");
    res.render("users/updateUser", { user });
  } catch (e) {
    res.status(500).send(e.message);
  }
};

const updateUser = async (req, res) => {
  try {
    const user = await CRUDService.updateUser(req.params.id, req.body);
    if (!user) return res.status(404).send("User not found");
    res.redirect("/users");
  } catch (e) {
    res.status(500).send(e.message);
  }
};

const deleteUser = async (req, res) => {
  try {
    await CRUDService.deleteUser(req.params.id);
    res.redirect("/users");
  } catch (e) {
    res.status(500).send(e.message);
  }
};

module.exports = {
  getHomePage,
  getCRUD,
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
