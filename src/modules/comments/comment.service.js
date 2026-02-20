import Comment from "../../DB/models/comments/comment.model.js";
import User from "../../DB/models/users/user.models.js";
import Post from "../../DB/models/posts/posts.model.js";
import { Op } from "sequelize";

export const bulkCreateComments = async (data) => {
  return await Comment.bulkCreate(data);
};

export const updateComment = async (id, userId, content) => {
  const comment = await Comment.findByPk(id);
  if (!comment || comment.userId !== userId)
    throw new Error("NOT_ALLOWED");

  comment.content = content;
  await comment.save();
  return comment;
};

export const findOrCreateComment = async (data) => {
  return await Comment.findOrCreate({ where: data });
};

export const searchComments = async (word) => {
  return await Comment.findAndCountAll({
    where: {
      content: { [Op.like]: `%${word}%` },
    },
  });
};

export const newestComments = async (postId) => {
  return await Comment.findAll({
    where: { postId },
    order: [["createdAt", "DESC"]],
    limit: 3,
  });
};

export const commentDetails = async (id) => {
  return await Comment.findByPk(id, {
    include: [User, Post],
  });
};
