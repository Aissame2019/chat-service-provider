import { sendWhatsAppMessage } from './whatsapp.js';
import { askGPT } from './gpt.js';


export const verifyWebhook = (req, res) => {
const mode = req.query['hub.mode'];
const token = req.query['hub.verify_token'];
const challenge = req.query['hub.challenge'];


if (mode === 'subscribe' && token === process.env.VERIFY_TOKEN) {
return res.status(200).send(challenge);
}
return res.sendStatus(403);
};


export const handleWebhook = async (req, res) => {
const msg = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
const phoneId = req.body.entry?.[0]?.changes?.[0]?.value?.metadata?.phone_number_id;


if (!msg || !msg.text) return res.sendStatus(200);


const from = msg.from;
const text = msg.text.body;


const reply = await askGPT(text);
await sendWhatsAppMessage(phoneId, from, reply);


res.sendStatus(200);
};