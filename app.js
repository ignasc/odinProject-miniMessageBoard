/*
https://www.theodinproject.com/lessons/node-path-nodejs-mini-message-board

Install express and ejs
*/

const express = require("express");
const app = express();
const path = require("node:path");

//set html template location
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// static assets
// const assetsPath = path.join(__dirname, "css");
// app.use(express.static(assetsPath));

// parses form data submitted in the URL-encoded format and makes it available in req.body
app.use(express.urlencoded({ extended: true }));

const messages = [
  {
    text: "Hi there!",
    name: "Amando",
    date: new Date("2025-04-17"),
  },
  {
    text: "Hello World!",
    name: "Charles",
    date: new Date("2026-07-12"),
  },
];

app.get("/", (req, res) => {
  res.render("index.ejs", { messages: messages, message: "This is main page" });
});

app.get("/new", (req, res) => {
  res.render("form.ejs");
});

app.post("/new", (req,res)=>{
  const messageText = req.body.messageText;
  const messageUser = req.body.messageUser;
  messages.push({
    text: messageText,
    name: messageUser,
    date: new Date(),
  })
  res.redirect("/")
})

app.get("/message/:id", (req, res)=>{
const id = req.params.id 
if(id < messages.length){
res.render("message.ejs", {message: messages[id]})
} else {
  res.redirect("/")
}
})

// Every thrown error in the application or the previous middleware function calling `next` with an error as an argument will eventually go to this middleware function
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send(err);
});

const PORT = 3000;
app.listen(PORT, (error) => {
  // This is important!
  // Without this, any startup errors will silently fail
  // instead of giving you a helpful error message.
  if (error) {
    throw error;
  }
});
