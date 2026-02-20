import {
  createUser,
  getUserByEmail,
  getUserById,
  upsertUser,
} from "./user.service.js";

export const signup = async (req, res) => {
  try {
    const user = await createUser(req.body);
    res.status(201).json({ message: "User created successfully", data: user });
  } catch (err) {
    if (err.message === "EMAIL_EXISTS") {
      return res.status(409).json({ message: "Email already exists" });
    }
    res.status(400).json({ error: err.message });
  }
};

export const findByEmail = async (req, res) => {
  const user = await getUserByEmail(req.body.email);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
 return res.status(201).json(user);
};

export const getById = async (req, res) => {
  const user = await getUserById(req.params.id);
    if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
 return res.status(201).json(user);
};

export const updateOrCreate = async (req, res) => {
  const user = await upsertUser(req.params.id, req.body);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
 return res.status(201).json(user);

};
