import express from "express";
import { currentUserRouter } from "./routes/current-user.js";
import { signinRouter } from "./routes/signin.js";
import { signupRouter } from "./routes/signup.js";
import { signoutRouter } from "./routes/signout.js";

const app = express();
app.use(express.json());

app.listen(3000, () => {
  console.log("Listening on port 3000!!!!");
});

app.use(currentUserRouter)
app.use(signinRouter)
app.use(signupRouter)
app.use(signoutRouter)

app.get("/api/users/currentuser", (req, res)=>{
  res.send("Hi currentuser")
})