/**
 * main.js
 * Punto de entrada para Appwrite Function
 * Envía mensajes a Telegram usando variables de entorno
 */

const { sendTelegramMessage } = require("../telegramMessages");

/**
 * Esta es la función principal que Appwrite ejecutará
 * @param {Object} context - Contexto de Appwrite Function
 * @param {Object} context.req - Request object
 * @param {Object} context.res - Response object
 * @param {Object} context.log - Logger
 * @param {Object} context.error - Error logger
 */
module.exports = async ({ req, res, log, error }) => {
  try {
    // Log para debugging
    log("Iniciando función de Telegram");

    // Verificar que las variables de entorno estén configuradas
    if (!process.env.TELEGRAM_BOT_TOKEN) {
      error(
        "TELEGRAM_BOT_TOKEN no está configurado en las variables de entorno",
      );
      return res.json(
        {
          success: false,
          error: "TELEGRAM_BOT_TOKEN no configurado",
        },
        500,
      );
    }

    if (!process.env.TELEGRAM_CHAT_ID) {
      error("TELEGRAM_CHAT_ID no está configurado en las variables de entorno");
      return res.json(
        {
          success: false,
          error: "TELEGRAM_CHAT_ID no configurado",
        },
        500,
      );
    }

    // Obtener el mensaje del body o query params
    let message = "";

    if (req.bodyJson && req.bodyJson.message) {
      message = req.bodyJson.message;
    } else if (req.body && typeof req.body === "string") {
      try {
        const parsed = JSON.parse(req.body);
        message = parsed.message;
      } catch (e) {
        message = req.body;
      }
    } else if (req.query && req.query.message) {
      message = req.query.message;
    }

    if (!message) {
      error("No se proporcionó ningún mensaje");
      return res.json(
        {
          success: false,
          error:
            'Se requiere un mensaje. Envía { "message": "tu mensaje" } en el body o ?message=texto en la URL',
        },
        400,
      );
    }

    log(`Enviando mensaje a Telegram: ${message.substring(0, 50)}...`);

    // Enviar el mensaje usando la función existente
    const result = await sendTelegramMessage(message);

    log("Mensaje enviado exitosamente");

    return res.json(
      {
        success: true,
        message: "Mensaje enviado a Telegram",
        telegramResponse: result,
      },
      200,
    );
  } catch (err) {
    error(`Error al enviar mensaje: ${err.message}`);
    return res.json(
      {
        success: false,
        error: err.message,
      },
      500,
    );
  }
};
