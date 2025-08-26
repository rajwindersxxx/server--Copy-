import request from "supertest";
import app from "../../src/app";
import mongoose from "mongoose";
const baseUrl = "/api/v1/library";
describe("should test library route ", () => {
  let bookId: number;
  it("should create new book", async () => {
    const res = await request.agent(app).post(baseUrl).send({
      bookName: "test name",
      bookCost: 200,
      description: "this is the test data",
      author: "rajwinder singh",
    });
    bookId = res.body.data._id;
    expect(res.statusCode).toBe(201);
    expect(res.body.data).toHaveProperty("_id");
    expect(res.body.data).toMatchObject({
      bookName: "test name",
      bookCost: 200,
      description: "this is the test data",
      author: "rajwinder singh",
    });
  });
  it("should return all books", async () => {
    const res = await request.agent(app).get(baseUrl);
    expect(res.statusCode).toBe(200);
  });
  it("should return specific books", async () => {
    console.log(`${baseUrl}/${bookId}`);
    const res = await request.agent(app).get(`${baseUrl}/${bookId}`);
    expect(res.statusCode).toBe(200);
  });
  it("should update book", async () => {
    const res = await request.agent(app).patch(`${baseUrl}/${bookId}`).send({
      bookName: "update name",
    });
    expect(res.statusCode).toBe(200);
  });
  it("should delete book ", async () => {
    const res = await request.agent(app).delete(`${baseUrl}/${bookId}`);
    expect(res.statusCode).toBe(200);
  });
  afterAll(async () => {
    await mongoose.connection.close();
  });
});
