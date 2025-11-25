import { google } from "googleapis";
import express from "express";
import tokens from "./cred.json" assert { type: "json" };

console.log("tokens", tokens);

const app = express();

const scopes = ["https://www.googleapis.com/auth/calendar"];

const oauth2Client = new google.auth.OAuth2(
  process.env.CLIENT_ID,
  process.env.CLIENT_SECRET,
  "http://localhost:3006/callback"
);

oauth2Client.setCredentials(tokens);

app.get("/auth", (req, res) => {
  const url = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: scopes,
    prompt: "consent",
  });

  res.redirect(url);
});

app.get("/callback", async (req, res) => {
  const code = req.query.code;
  const { tokens } = await oauth2Client.getToken(code);
  console.log(tokens);
  res.send("success");
});

app.listen(3006, () => console.log("server running"));
