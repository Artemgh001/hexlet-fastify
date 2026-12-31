export default async function (app, opt) {
  app.get("/users/:usersId", (req, res) => {
    res.send("GET users");
  });
  app.post("/users", (req, res) => {
    res.send("POST users");
  });
  app.get("/hello", (req, res) => {
    const { name } = req.query;
    if (!name) {
      res.send("Hello, world!");
    }
    res.send(`Hello, ${name}!`);
  });
}
