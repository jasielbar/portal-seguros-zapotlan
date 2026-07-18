import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  throw new Error(
    "No se encontró OPENAI_API_KEY. Revisa el archivo .env.local en la raíz del proyecto."
  );
}

export const openai = new OpenAI({
  apiKey,
});