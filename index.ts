import { ChatGroq } from "@langchain/groq";
import { createEventTool } from "./tools.ts";
import { END, MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { ToolNode } from "@langchain/langgraph/prebuilt";

const tools: any = [createEventTool];

const model = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0,
  apiKey: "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",
}).bindTools(tools);

async function callModel(state: typeof MessagesAnnotation.State) {
  const response = await model.invoke(state.messages);
  return { messages: [response] };
}

const toolNode = new ToolNode(tools);

const shouldContinue = (state: any) => {
  const messages = state.messages;
  const lastNode = messages[messages.length - 1];
  if (lastNode?.tool_calls?.length) return "tools";
  return "__end__";
};

const graph = new StateGraph(MessagesAnnotation)
  .addNode("assistant", callModel)
  .addNode("tools", toolNode)
  .addEdge("__start__", "assistant")
  .addEdge("tools", "assistant")
  .addConditionalEdges("assistant", shouldContinue, {
    __end__: END,
    tools: "tools",
  });

const app = graph.compile();

async function main() {
  const result = await app.invoke({
    messages: [
      {
        role: "user",
        content:
          "Can you please create a meeting for tomorrow at 3pm about project demo?",
      },
    ],
  });

  console.log("AI", result.messages[result.messages.length - 1]);
}

main();
