const express = require("express");
const app = express();
app.use(express.json());

app.get("/api/users/:id", (req, res) => {
  res.json({
    id: req.params.id,
    name: "Pratik",
    email: "pratik@example.com",
  });
});

app.listen(4001, () => console.log("Demo API running on :4001"));
