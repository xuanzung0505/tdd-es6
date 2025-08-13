import express from "express";
import services from "./services";

const app = express();
app.get("/users/:username", async (req, res) => {
  const { username } = req.params;
  try {
    const user = await services.getUserByUsername(username);
    if (user === null) res.status(404).send();
    res.json(user);
  } catch (error) {
    res.status(500).json(error);
  }
});

export { app };
