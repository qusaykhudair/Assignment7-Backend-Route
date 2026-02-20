import User from "../../DB/models/users/user.models.js";


// Create a new user by user model
export const createUser = async ({ name, email, password }) => {
  // check if email exists
  const exists = await User.findOne({ where: { email } });
  if (exists) {
    throw new Error("email already exists");
  }

  const user = User.build({ name, email, password });
  await user.save(); 

  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
};

export const getUserByEmail = async (email) => {
  return await User.findOne({ where: { email } });
};

export const getUserById = async (id) => {
  return await User.findByPk(id, {
    attributes: { exclude: ["role"] },
  });
};

export const upsertUser = async (id, data) => {
  await User.upsert({ id, ...data }, { validate: false });
  return await User.findByPk(id);
};

