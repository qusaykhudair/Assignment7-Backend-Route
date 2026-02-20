import Post from "../../DB/models/posts/posts.model.js";
import User from "../../DB/models/users/user.models.js";
import Comment from "../../DB/models/comments/comment.model.js";
import sequelize from "../../DB/connection.js";

export const createPost = async (data) => {
  const post = new Post(data);
  await post.save();
  return post;
};

export const deletePost = async (postId, userId) => {
  const post = await Post.findByPk(postId);
  if (!post || post.userId !== userId)
    throw new Error("NOT_ALLOWED");

  await post.destroy();
};

export const getPostDetails = async () => {
  return await Post.findAll({
    attributes: ["id", "title"],
    include: [
      { model: User, attributes: ["id", "name"] },
      { model: Comment, attributes: ["id", "content"] },
    ],
  });
};

export const getPostsWithCommentCount = async () => {
  return await Post.findAll({
    attributes: [
      "id",
      "title",
      [sequelize.fn("COUNT", sequelize.col("Comments.id")), "commentCount"],
    ],
    include: [{ model: Comment, attributes: [] }],
    group: ["Post.id"],
  });
};
