import axios from 'axios';


export const sendWhatsAppMessage = async (phoneNumberId, to, body) => {
const url = `https://graph.facebook.com/v19.0/${phoneNumberId}/messages`;


await axios.post(
url,
{
messaging_product: 'whatsapp',
to,
type: 'text',
text: { body }
},
{
headers: {
Authorization: `Bearer ${process.env.META_ACCESS_TOKEN}`,
'Content-Type': 'application/json'
}
}
);
};