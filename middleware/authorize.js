export function authorizeModification(req, res, next) {
  const user = req.user;
  const isParent = user?.role === "parent";
  const isOwnList =
    user?.role === "child" && String(req.params.userId) === String(user.id);

  if (!isParent && !isOwnList) {
    return res.status(403).json({ error: "Access denied" });
  }

  next();
}