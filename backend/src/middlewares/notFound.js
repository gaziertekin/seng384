function notFound(_req, res) {
  res.status(404).json({ error: "ROUTE_NOT_FOUND" });
}

module.exports = notFound;
