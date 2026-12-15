// Round money to 2 decimals
const round2 = (n) => Math.round(n * 100) / 100;

// Makes user text safe to use inside a regex
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Reads ?page=&limit= safely
const parsePagination = (query, defaultLimit = 12, maxLimit = 50) => {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(maxLimit, Math.max(1, parseInt(query.limit, 10) || defaultLimit));
  return { page, limit };
};

module.exports = { round2, escapeRegex, parsePagination };
