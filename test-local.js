/**
 * test-local.js
 * Script para probar la función de Telegram localmente
 * Simula el entorno de Appwrite Function
 */

// Cargar variables de entorno desde .env si existe
require('dotenv').config();

const { sendTelegramMessage } = require("./telegramMessages");

// Simular el contexto de Appwrite Function
const mockContext = {
    req: {
        bodyJson: {
            message: "🧪 Mensaje de prueba desde localhost"
        },
        body: JSON.stringify({ message: "🧪 Mensaje de prueba desde localhost" }),
        query: {}
    },
    res: {
        json: (data, statusCode = 200) => {
            console.log(`\n📤 RESPUESTA (Status ${statusCode}):`);
            console.log(JSON.stringify(data, null, 2));
            return data;
        }
    },
    log: (message) => {
        console.log(`ℹ️  LOG: ${message}`);
    },
    error: (message) => {
        console.error(`❌ ERROR: ${message}`);
    }
};

// Importar la función principal
const mainFunction = require("./src/main");

// Ejecutar la prueba
async function runTest() {
    console.log("🚀 Iniciando prueba local de la función de Telegram\n");
    console.log("📋 Variables de entorno:");
    console.log(`   TELEGRAM_BOT_TOKEN: ${process.env.TELEGRAM_BOT_TOKEN ? '✅ Configurado' : '❌ No configurado'}`);
    console.log(`   TELEGRAM_CHAT_ID: ${process.env.TELEGRAM_CHAT_ID ? '✅ Configurado' : '❌ No configurado'}`);
    console.log("\n" + "=".repeat(60) + "\n");

    try {
        await mainFunction(mockContext);
        console.log("\n✅ Prueba completada exitosamente!");
    } catch (err) {
        console.error("\n❌ Error durante la prueba:");
        console.error(err);
        process.exit(1);
    }
}

// Ejecutar
runTest();
