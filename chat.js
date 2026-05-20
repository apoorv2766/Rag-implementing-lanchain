import readline from "readline/promises";
import Groq from "groq-sdk";
import { vectorStore } from "./prepare.js";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function chat() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  while (true) {
    const question = await rl.question("You: ");
    if (question === "/bye") {
      break;
    }

    //retrieval step
    const relevantChunks = await vectorStore.similaritySearch(question, 3);
    const context = relevantChunks.map(chunk => chunk.pageContent).join("\n\n");
    // console.log(context);

    const systemPrompt = `You are a helpful assistant. Use the following context to answer the question. User the 
     following releavent pieces of information to answer the question. If you dont know the answer, say you dont know.`;

    const userPrompt = `Question: ${question};
      Revelent context : ${context}`
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
    });
    console.log("Assistant:", completion.choices[0].message.content);
  }
  rl.close();

}
chat();
