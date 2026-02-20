import {
  bulkCreateComments,
  updateComment,
  findOrCreateComment,
  searchComments,
  newestComments,
  commentDetails,
} from "./comment.service.js";

export const addComments = async (req, res) => {
  const comments = await bulkCreateComments(req.body);
  res.status(201).json({message: "Comments added", comments});
};

export const editComment = async (req, res) => {
  try {
    const comment = await updateComment(
      req.params.commentId,
      req.body.userId,
      req.body.content
    );
    res.status(200).json({ message: "Comment updated", comment });
  } catch (err) {
    if (err.message === "NOT_ALLOWED") {
      return res.status(403).json({ message: "Not allowed" });
    }
    res.status(500).json({ message: "Internal server error" });
  }
};

export const findOrCreate = async (req, res) => {
  const result = await findOrCreateComment(req.body);
  res.json(result);
};

export const search = async (req, res) => {
  const result = await searchComments(req.query.word);
  res.json(result);
};

export const newest = async (req, res) => {
  const comments = await newestComments(req.params.postId);
  res.json(comments);
};

export const details = async (req, res) => {
  const comment = await commentDetails(req.params.id);
  res.json(comment);
};
