# 🚀 Guía Rápida: Probar Localmente

## Paso 1: Instalar Dependencias

```bash
npm install
```

## Paso 2: Configurar Variables de Entorno

1. Copia el archivo de ejemplo:

   ```bash
   copy .env.example .env
   ```

2. Edita `.env` con tus valores reales:

   ```env
   TELEGRAM_BOT_TOKEN=tu_token_aqui
   TELEGRAM_CHAT_ID=tu_chat_id_aqui
   ```

   > ⚠️ **¿No tienes estos valores?** Lee la [Guía de BotFather](file:///C:/Users/usuario/.gemini/antigravity/brain/8d6bb4e7-f358-469d-9dab-adcb5c9a50fc/GUIA_BOTFATHER.md)

## Paso 3: Ejecutar la Prueba

```bash
npm test
```

Deberías ver algo como:

```
🚀 Iniciando prueba local de la función de Telegram

📋 Variables de entorno:
   TELEGRAM_BOT_TOKEN: ✅ Configurado
   TELEGRAM_CHAT_ID: ✅ Configurado

============================================================

ℹ️  LOG: Iniciando función de Telegram
ℹ️  LOG: Enviando mensaje a Telegram: 🧪 Mensaje de prueba desde localhost...
ℹ️  LOG: Mensaje enviado exitosamente

📤 RESPUESTA (Status 200):
{
  "success": true,
  "message": "Mensaje enviado a Telegram",
  "telegramResponse": {
    "ok": true,
    "result": { ... }
  }
}

✅ Prueba completada exitosamente!
```

Y recibirás el mensaje en tu grupo de Telegram! 🎉

---

## 🔧 Comandos Disponibles

| Comando       | Descripción                                |
| ------------- | ------------------------------------------ |
| `npm install` | Instalar dependencias                      |
| `npm test`    | Ejecutar prueba local                      |
| `npm start`   | Iniciar la función (requiere Appwrite CLI) |

---

## ❌ Solución de Problemas

### Error: "TELEGRAM_BOT_TOKEN no configurado"

- Verifica que el archivo `.env` existe
- Verifica que las variables están correctamente escritas
- No uses espacios alrededor del `=`

### Error: "Telegram API error"

- Verifica que el token es correcto
- Verifica que el Chat ID es correcto
- Asegúrate de que el bot está en el grupo

### No recibo el mensaje en Telegram

- Verifica que el bot está añadido al grupo
- Verifica que el Chat ID es el correcto (debe ser negativo para grupos)
- Prueba enviando un mensaje directo al bot primero

---

## 📚 Recursos

- [Guía Completa de BotFather](file:///C:/Users/usuario/.gemini/antigravity/brain/8d6bb4e7-f358-469d-9dab-adcb5c9a50fc/GUIA_BOTFATHER.md)
- [README del Proyecto](file:///e:/Proyectos/Backend/NodeJS/Functions/telegram_messages/README.md)
- [Documentación de Telegram Bot API](https://core.telegram.org/bots/api)
