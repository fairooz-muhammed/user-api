const users = require("../data.json");
const { formatUser, getStatisticsOnUsers } = require("../utils/statsUtils");

exports.getUsers = (req, res, next) => {
  try {
    const {
      page = "1",
      limit = "10",
      fname,
      location,
      sortBy,
      sortOrder = "asc",
    } = req.query;

    let filtered = [...users];

    // Filtering
    if (fname)
      filtered = filtered.filter(
        (u) => (u.fname || "").toLowerCase() === fname.toLowerCase()
      );
    if (location)
      filtered = filtered.filter(
        (u) => (u.location || "").toLowerCase() === location.toLowerCase()
      );

    // Sorting
    if (sortBy) {
      const order = sortOrder.toLowerCase() === "desc" ? -1 : 1;
      filtered.sort((a, b) => {
        const av = (a[sortBy] || "").toString().toLowerCase();
        const bv = (b[sortBy] || "").toString().toLowerCase();
        return av > bv ? order : av < bv ? -order : 0;
      });
    }

    // Pagination
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.max(1, parseInt(limit));
    const totalUsers = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalUsers / limitNum));
    const currentPage = Math.min(pageNum, totalPages);
    const start = (currentPage - 1) * limitNum;
    const paged = filtered.slice(start, start + limitNum);

    const response = {
      users: paged.map(formatUser),
      pagination: {
        currentPage,
        totalPages,
        totalUsers,
        hasNext: currentPage < totalPages,
        hasPrev: currentPage > 1,
      },
      statistics: getStatisticsOnUsers(filtered),
    };

    res.json(response);
  } catch (e) {
    next(e);
  }
};
