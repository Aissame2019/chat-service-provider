import OpenAI from 'openai';


const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });


export const askGPT = async (message) => {
const completion = await openai.chat.completions.create({
model: 'gpt-4.1-mini',
messages: [
{ role: 'system', content: 'You are a Moroccan real estate assistant. Reply in Darija, short and helpful.' },
{ role: 'user', content: message }
],
max_tokens: 120
});


return completion.choices[0].message.content;
};