/**
 * telegram.js
 * Función segura para enviar mensajes a Telegram usando Bot API
 * Token y chat_id vienen de variables de entorno
 */

const fetch = require("node-fetch");

/**
 * Env variables necesarias:
 * process.env.TELEGRAM_BOT_TOKEN
 * process.env.TELEGRAM_CHAT_ID
 */
async function sendTelegramMessage(message) {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
        throw new Error("Faltan TELEGRAM_BOT_TOKEN o TELEGRAM_CHAT_ID en variables de entorno");
    }

    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text: message })
    });

    const data = await res.json();

    if (!data.ok) {
        throw new Error(`Telegram API error: ${JSON.stringify(data)}`);
    }

    return data;
}

// Exportamos la función para usarla en otros archivos
module.exports = { sendTelegramMessage };