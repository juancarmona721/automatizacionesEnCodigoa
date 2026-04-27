import { ChatOpenAI } from "@langchain/openai";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { TavilySearch } from "@langchain/tavily";
import fs from 'fs';
import { DynamicTool } from "@langchain/core/tools";



const llm = new ChatOpenAI({ model: "gpt-4o-mini" });
const searchtool = new TavilySearch({ maxResults: 3 });
const agent = createReactAgent({ llm, tools: [searchtool] });

const result = await agent.invoke({
    messages: [{ role: "user", content: "investiga noticias de IA en colombia" }]
});

console.log(result.messages[result.messages.length - 1].content);




const leer_archivo = new DynamicTool({
    name: "leer_archivo_local",

    description: "usa esta herramienta solo y unicamente cuando el usuario haga preguntas hacerca de documentos, o quiera saber informacion de una documento especifico",

    func: async (nombreDelArchivo) => {
        try {
            const contenido = fs.readFileSync(nombreDelArchivo, 'utf-8');

            return `Contenido del archivo:\n${contenido}`;

        } catch (error) {
            return "Error: No se pudo encontrar el archivo. Verifica el nombre y la extensión.";
        }
    }
})