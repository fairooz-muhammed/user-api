module.exports = function validateQuery(req, res, next) {
  const { page, limit, sortOrder } = req.query;

  if (page && isNaN(parseInt(page))) {
    return res.status(400).json({ error: "page must be a number" });
  }
  if (limit && isNaN(parseInt(limit))) {
    return res.status(400).json({ error: "limit must be a number" });
  }
  if (sortOrder && !["asc", "desc"].includes(sortOrder.toLowerCase())) {
    return res
      .status(400)
      .json({ error: "sortOrder must be either asc or desc" });
  }
  next();
};
