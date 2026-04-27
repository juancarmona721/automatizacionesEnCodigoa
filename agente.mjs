import { ChatOpenAI } from "@langchain/openai";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { TavilySearch } from "@langchain/tavily"; // ¡Ruta nueva!

const llm = new ChatOpenAI({ model: "gpt-4o-mini" });
const searchtool = new TavilySearch({ maxResults: 3 }); // ¡Nombre nuevo!

const agent = createReactAgent({ llm, tools: [searchtool] });

const result = await agent.invoke({
    messages: [{ role: "user", content: "investiga noticias de IA en colombia" }]
});

console.log(result.messages[result.messages.length - 1].content);