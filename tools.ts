import { tool } from "@langchain/core/tools";
import { google } from "googleapis";
import tokens from "./cred.json" with { type: "json" };
import z from "zod";

const oauth2Client = new google.auth.OAuth2(
  process.env.CLIENT_ID,
  process.env.CLIENT_SECRET,
  "http://localhost:3006/callback"
);

oauth2Client.setCredentials(tokens);

export const createEventTool = tool(
  async () => {
    console.log("hhjj");
    return "the meeting is created";
  },
  {
    name: "tell_weather",
    description: "description: Tell currect weather.",
    schema: z.object({
      title: z.string().describe("The title or name of the meeting"),
      date: z
        .string()
        .describe(
          "The date and time of the meeting, e.g., 'tomorrow at 3pm' or '2025-11-14 15:00'"
        ),
    }),
  }
);

export const getEventTool = tool(
  async () => {
    const events = google.calendar({ version: "v3", auth: oauth2Client });
    const res = await events.events.list({
      calendarId: "primary",
      timeMin: new Date().toISOString(),
      maxResults: 10,
      singleEvents: true,
      orderBy: "startTime",
    });
    console.log(res.data.items);
  },
  {
    name: "get_events",
    description: "Get all events from calendar.",
    schema: z.object({
    }),
  }
);
