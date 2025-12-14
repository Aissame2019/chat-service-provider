import express from 'express';
import { verifyWebhook, handleWebhook } from './webhook.js';


const app = express();
app.use(express.json());


app.get('/webhook', verifyWebhook);
app.post('/webhook', handleWebhook);


app.listen(process.env.PORT, () => {
console.log('Meta WhatsApp bot running');
});