var _ = require("lodash");

const dummy = (blogs) => {
  return 1;
};

const totalLikes = (blogs) => {
  return blogs.reduce((sum, blog) => sum + blog.likes, 0);
};

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) {
    return null;
  }
  return blogs.reduce(
    (fav, blog) => (blog.likes > fav.likes ? blog : fav),
    blogs[0]
  );
};

const mostBlogs = (blogs) => {
  if (blogs.length === 0) {
    return null;
  }

  const groupedBlogs = _.groupBy(blogs, "author");

  const authorWithMostBlogs = _.map(groupedBlogs, (blogs, author) => ({
    author,
    blogs: blogs.length,
  }));

  return _.maxBy(authorWithMostBlogs, "blogs");
};

const mostLikes = (blogs) => {
  if (blogs.length === 0) {
    return null;
  }

  const groupedBlogs = _.groupBy(blogs, "author");

  const authorWithMostLikes = _.map(groupedBlogs, (blogs, author) => ({
    author,
    likes: _.sumBy(blogs, "likes"),
  }));

  return _.maxBy(authorWithMostLikes, "likes");
};

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes,
};
