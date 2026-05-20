//  Implementation Plan
//   stage 1 - indexing
//  1- load the document - pdf, text //completed
//  2- chunk the document  //completed
//  3- generate vector embeddings  //completed
//  4- store the vector embeddings  - vector database
//  stage 2 - using the chatbot
// 1- setup LLM
// 2- add retrieval step
// 3- pass input + relevent information to LLM
// 4- congrulations you have built a chatbot that can answer questions based on the document you have uploaded


import { indexTheDocument } from "./prepare.js";

const filePath = "./cg-internal-docs.pdf";
indexTheDocument(filePath);