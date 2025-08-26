import { model, Schema } from "mongoose";

const librarySchema = new Schema({
  bookName: { type: String, required: true },
  bookCost: { type: Number, required: true },
  description: { type: String, required: true },
  author: { type: String },
});

export const Library = model("library", librarySchema)
