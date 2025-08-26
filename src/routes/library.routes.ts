import express from "express";
import { libraryController } from "../controller/library.controller";
const libraryRoute = express.Router();

libraryRoute
  .route("/")
  .post(libraryController.createBook)
  .get(libraryController.getBooks);
libraryRoute
  .route("/:id")
  .get(libraryController.getBook)
  .patch(libraryController.updateBook)
  .delete(libraryController.deleteBook);
export default libraryRoute;
