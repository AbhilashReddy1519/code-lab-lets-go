import express, { type Express } from 'express';
import dotenv from 'dotenv';
const app:Express = express();

dotenv.config();

app.get('/', (_, res) => {
  res.json({
    message: "Welcome back abhilash into development again be motivated",
    motivation: "Don't give up"
  })
})


app.listen(3000, () => {
  console.log("App is running on port 3000");
});