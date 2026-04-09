import { createApp } from "json-server";

const port = process.env.PORT || 3004;

const app = createApp("db.json");

app.listen(port, () => {
  console.log("JSON Server is running on port " + port);
});