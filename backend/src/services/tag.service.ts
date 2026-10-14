import { tagRepository } from "../repositories/index.js";
import { createAppError } from "../utils/index.js";

export const createTag = async (name: string, userId: number) => {
  const tag = await tagRepository.insterTag(name, userId);
  return {
    message: "Tag created successfully",
    data: {
      id: tag.id,
    },
  };
};

export const getTags = async (userId: number) => {
  const tags = await tagRepository.getTags(userId);
  return {
    data: tags,
  };
};

export const updateTag = async (name: string, userId: number, id: number) => {
  const updatedTag = await tagRepository.updateTag(name, userId, id);
  if (!updatedTag) {
    throw createAppError("Tag not found", 404);
  }
  return {
    data: updatedTag,
  };
};

export const deleteTag = async (userId: number, id: number) => {
  const isDeleted = await tagRepository.deleteTag(userId, id);
  if (!isDeleted) {
    throw createAppError("tag not found", 404);
  }
};
