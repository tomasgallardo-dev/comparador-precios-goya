# Comparador de Precios - Goya

Comparador de precios de supermercados de Goya. Backend en Node/Express/TypeScript + MongoDB.

## Estado
En desarrollo. Fase 5 completada (rutas, auth JWT, validacion con zod).

## Requisitos
- Node 20+
- MongoDB

## Como correr
1. `cd server`
2. `npm install`
3. Copia `.env.example` a `.env` y completa las variables
4. `npm run dev`

## Variables de entorno
- `PORT`
- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_REFRESH_SECRET`
- `JWT_EXPIRES_MINUTES`
- `JWT_REFRESH_EXPIRES_DAYS`
