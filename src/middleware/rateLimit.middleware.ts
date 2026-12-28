import rateLimit from 'express-rate-limit';
import {sendError} from '../shared/helpers/response.helper.js';

// Limite estricto solo para POST /auth/login
export const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,     // Ventana de 15 minutos
    limit: 5,                     // Limite de 5 solicitudes por ventana
    skipSuccessfulRequests: true, // los logins exitosos no cuentan para el límite
    standardHeaders: true,       // Habilitar cabeceras de límite de tasa estándar
    legacyHeaders: false,         // Deshabilitar cabeceras de límite de tasa heredadas
    handler: (_req, res) =>
        sendError(res, 'Demasiados intentos fallidos. Intenta de nuevo en 15 minutos.', 429),
});