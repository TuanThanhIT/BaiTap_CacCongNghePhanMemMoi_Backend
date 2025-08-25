import { Request, Response } from "express";
import CRUDService, { UserPayload } from "../services/CRUDService";

export const getHomePage = (_req: Request, res: Response) => {
  res.render("crud");
};

export const getCRUD = (_req: Request, res: Response) => {
  res.render("crud");
};

export const createUser = async (
  req: Request<{}, any, UserPayload>,
  res: Response
) => {
  try {
    await CRUDService.createUser(req.body);
    res.redirect("/users");
  } catch (e: any) {
    res.status(500).send(e.message);
  }
};

export const getAllUsers = async (_req: Request, res: Response) => {
  try {
    const users = await CRUDService.getAllUsers();
    res.render("users/findAllUser", { users });
  } catch (e: any) {
    res.status(500).send(e.message);
  }
};

export const getUserById = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const id = Number(req.params.id);
    const user = await CRUDService.getUserById(id);
    if (!user) return res.status(404).send("User not found");
    res.render("users/updateUser", { user });
  } catch (e: any) {
    res.status(500).send(e.message);
  }
};

export const updateUser = async (
  req: Request<{ id: string }, any, UserPayload>,
  res: Response
) => {
  try {
    const id = Number(req.params.id);
    const user = await CRUDService.updateUser(id, req.body);
    if (!user) return res.status(404).send("User not found");
    res.redirect("/users");
  } catch (e: any) {
    res.status(500).send(e.message);
  }
};

export const deleteUser = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const id = Number(req.params.id);
    await CRUDService.deleteUser(id);
    res.redirect("/users");
  } catch (e: any) {
    res.status(500).send(e.message);
  }
};
