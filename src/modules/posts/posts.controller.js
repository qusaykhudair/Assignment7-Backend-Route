import {
  createPost,
  deletePost,
  getPostDetails,
  getPostsWithCommentCount,
} from "./posts.service.js";

export const addPost = async (req, res) => {
  const post = await createPost(req.body);
  res.status(201).json({ message: "Post created successfully", data: post });
};

export const removePost = async (req, res) => {
    if (!req.params.postId)
        { return res.status(404).json({ message: "Post not found" });}
  try {
    await deletePost(req.params.postId, req.body.userId);
    res.status(201).json({ message: "Post deleted successfully" });
  } catch (err) {
    res.status(403).json({ message: "You are not allowed to delete this post" });
  }
};

export const postDetails = async (req, res) => {
  const posts = await getPostDetails();
  res.json(posts);
};

export const postCommentCount = async (req, res) => {
  const posts = await getPostsWithCommentCount();
  res.json(posts);
};
