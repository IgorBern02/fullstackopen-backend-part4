const blogsRouter = require("express").Router();
const Blog = require("../models/blog");

blogsRouter.get("/", (request, response) => {
  Blog.find({}).then((blogs) => {
    response.json(blogs);
  });
});

// blogsRouter.post("/", (request, response) => {
//   const blog = new Blog(request.body);

//   blog.save().then((result) => {
//     response.status(201).json(result);
//   });
// });

blogsRouter.post("/", async (request, response) => {
  const body = request.body;

  if (!body.title || !body.url) {
    return response.status(400).json({ error: "title or url missing" });
  }

  const blog = new Blog({
    title: body.title,
    author: body.author,
    url: body.url,
    likes: body.likes || 0, // garante 0 se não for enviado
  });

  const savedBlog = await blog.save();
  response.status(201).json(savedBlog);
});

// blogsRouter.delete("/:id", (request, response) => {
//   Blog.findByIdAndRemove(request.params.id)
//     .then(() => {
//       response.status(204).end();
//     })
//     .catch((error) => {
//       response.status(400).send({ error: "malformatted id" });
//     });
// });
blogsRouter.delete("/:id", async (request, response) => {
  try {
    console.log("Tentando deletar ID:", request.params.id);

    const blog = await Blog.findByIdAndDelete(request.params.id); // <-- use findByIdAndDelete

    if (!blog) {
      return response.status(404).end();
    }

    response.status(204).end();
  } catch (error) {
    console.error("Erro ao deletar:", error.message);
    response.status(500).json({ error: "Erro interno no servidor" });
  }
});

// blogsRouter.delete('/:id', async (request, response) => {
//   await Blog.findByIdAndRemove(request.params.id)
//   response.status(204).end()
// })
module.exports = blogsRouter;
