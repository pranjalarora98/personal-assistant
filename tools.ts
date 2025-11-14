import { tool } from "@langchain/core/tools";
import z from "zod";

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
