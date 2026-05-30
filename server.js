const express = require("express");
const { authenticate, authorize } = require("./middleware/auth");
const app = express();
app.use(express.json());

app.get("/profile", authenticate, (req, res) => res.json({ message: "User profile", user: req.user }));
app.get("/admin/dashboard", authenticate, authorize("admin"), (req, res) => res.json({ message: "Admin dashboard" }));
app.delete("/admin/users/:id", authenticate, authorize("admin"), (req, res) => res.json({ message: "User removed" }));

app.listen(7100, () => console.log("Role Guard running on port 7100"));