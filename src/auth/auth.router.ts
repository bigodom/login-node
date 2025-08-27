import { Router } from "express";
import { login } from "./auth.controler.js";

/**
 * @swagger
 * /api/login:
 *  post:
 *  summary: Realiza o login do usuário
 *  tags: [Auth]
 *  requestBody:
 *  required: true
 *  content:
 *  application/json:
 *  schema:
 *  type: object
 *  properties:
 *  login:
 *  type: string
 *  email:
 *  tpye: string
 *  password:
 *  type: string
 *  responses:
 *  200:
 *  description: Usuário logado com sucesso
 *  401:
 *  description: Credenciais inválidas           
 */
export const authRouter = Router();
authRouter.post('/login', login);