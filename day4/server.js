const express = require("express");
const cors = require('cors');
const app = express();
require("dotenv").config();
const port = process.env.PORT || 5000;
const mongoose = require("mongoose");

const { createAccount, login, getUsers, updateUser, deleteUser } = require("./controllers/user");
const { createNotebook, getNotes, updateNotebook, deleteNotebook } = require("./controllers/notes");

app.use(express.json());
app.use(cors());

app.post("/signin", createAccount);
app.post("/login", login);

app.post("/api/notes", createNotebook);
app.get("/api/notes", getNotes);
app.put("/api/notes/:id", updateNotebook);
app.delete("/api/notes/:id", deleteNotebook);

app.get("/api/users", getUsers);
app.post("/api/users", createAccount);
app.put("/api/users/:id", updateUser);
app.delete("/api/users/:id", deleteUser);

mongoose.connect(process.env.mongo_url)
.then(() => {
    console.log("database is connected");
    app.listen(port, () => {
        console.log(`server is running port number ${port}`);
    });
})
.catch((e) => {
    console.log("something went wrong", e);
});