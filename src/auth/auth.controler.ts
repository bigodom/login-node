import type { RequestHandler } from "express"
import { prisma } from "../db/prisma.js";
import argon2 from 'argon2';
import jwt from 'jsonwebtoken'



export const login: RequestHandler = async (req, res) => {
    const { login, password } = req.body;
    const user = await prisma.user.findUnique({
        where: {login}, 
        include: {roles: true}
    })
    if(!user) return res.status(401).json({ error: 'Invalid credentials' });

    const verifyPassword = await argon2.verify(user.password, password);
    if(!verifyPassword) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
        { sub: user.id, roles: user.roles.map(role => role.name) }, 
        process.env.JWT_ACCESS_SECRET!,
        { expiresIn: '15m' }
    );

    res.json({ accesToken: token });

}