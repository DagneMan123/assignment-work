const slugify = require('slugify');

const generateSlug = (text) => {
  return slugify(text, {
    lower: true,
    strict: true,
    trim: true
  }) + '-' + Date.now();
};

const calculateReadTime = (content) => {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  const time = Math.ceil(wordCount / wordsPerMinute);
  return time < 1 ? 1 : time;
};

const formatDate = (date) => {
  return new Date(date).toISOString();
};

const paginate = (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  return { limit: parseInt(limit), offset: parseInt(offset) };
};

module.exports = {
  generateSlug,
  calculateReadTime,
  formatDate,
  paginate
};