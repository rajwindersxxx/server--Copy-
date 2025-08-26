import { Library } from "./../MongoDBModel";
import { catchAsync } from "../utils/catchAsync";
// import response from "../utils/response";

export class libraryController {
  static createBook = catchAsync(async (req, res, _next) => {
    const data = await Library.create(req.body);
    res.status(201).json({
      status: "success",
      data,
    });
  });
  static updateBook = catchAsync(async (req, res, _next) => {
    const data = await Library.findByIdAndUpdate(req.params.id, req.body);
    res.status(200).json({
      status: "success",
      data,
    });
  });
  static getBooks = catchAsync(async (req, res, _next) => {
    // const filter = new APIFeatures(req, Library).paginate();
    // const docs = await filter.query
    // console.log(docs)
    const data = await Library.find().select("bookName");
    res.status(200).json({
      status: "success",
      data,
    });
  });
  static getBook = catchAsync(async (req, res, _next) => {
    const data = await Library.findById(req.params.id);
    res.status(200).json({
      status: "success",
      data,
    });
  });
  static deleteBook = catchAsync(async (req, res, _next) => {
    const data = await Library.findByIdAndDelete(req.params.id);
    res.status(200).json({
      status: "success",
      data,
    });
  });
}
