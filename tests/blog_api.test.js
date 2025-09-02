require("dotenv").config({ path: ".env.test" });
const mongoose = require("mongoose");
const supertest = require("supertest");
const app = require("../app");
const Blog = require("../models/blog");

const api = supertest(app);

jest.setTimeout(20000);

beforeAll(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Conectado ao MongoDB de teste!");
  } catch (error) {
    console.error("Erro ao conectar no MongoDB:", error.message);
  }
});

const initialBlogs = [
  {
    title: "Blog 1",
    author: "Igor",
    url: "http://blog1.com",
    likes: 5,
  },
  {
    title: "Blog 2",
    author: "Bern",
    url: "http://blog2.com",
    likes: 10,
  },
];

beforeEach(async () => {
  await Blog.deleteMany({});
  await Blog.insertMany(initialBlogs);
});

test("blogs são retornados como JSON e na quantidade correta", async () => {
  const response = await api
    .get("/api/blogs")
    .expect(200)
    .expect("Content-Type", /application\/json/);

  expect(response.body).toHaveLength(initialBlogs.length);
});

afterAll(async () => {
  await mongoose.connection.close();
});
