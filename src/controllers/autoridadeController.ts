import type { Request, Response } from "express";
import { prisma } from "../services/prisma";

export const AutoridadeController = {
    async getAutoridades(req: Request, res: Response) {
        const search = req.query.search as string;

        const result = await prisma.autoridade.findMany({
            where: {
                nome: {
                    contains: search,
                }
            },
            take: 10,
        });
        console.log(result);
        const autoridades = result.map(a => ({
            id: a.id_autoridade,
            nome: a.nome
        }
        ));

        res.json(autoridades);
    },

    async getById(req: Request, res: Response) {
        const id = Number(req.params.id);

        const autoridade = await prisma.autoridade.findUnique({
            where: { id_autoridade: id },
        });

        if (!autoridade) return res.status(404).json({ message: "Autoridade não encontrada" });

        res.json(autoridade);
    },

    async create(req: Request, res: Response) {
        try {
            const {
                nome,
                sobrenome,
                nomeCompleto,
                dataNascimento,
                localNascimento,
                dataFalecimento,
                localFalecimento
            } = req.body;

            if (!nome) {
                return res.status(400).json({ error: "O campo 'nome' é obrigatório." });
            }

            const novaAutoridade = await prisma.autoridade.create({
                data: {
                    nome,
                    sobrenome,
                    nomeCompleto,
                    dataNascimento,
                    localNascimento,
                    dataFalecimento,
                    localFalecimento,
                },
            });

            return res.status(201).json(novaAutoridade);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: "Erro ao criar autoridade." });
        }
    },
    async update(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);

            const {
                nome,
                sobrenome,
                nomeCompleto,
                dataNascimento,
                localNascimento,
                dataFalecimento,
                localFalecimento,
            } = req.body;

            const autoridadeAtualizada = await prisma.autoridade.update({
                where: { id_autoridade: id },
                data: {
                    nome,
                    sobrenome,
                    nomeCompleto,
                    dataNascimento,
                    localNascimento,
                    dataFalecimento,
                    localFalecimento,
                },
            });

            return res.json(autoridadeAtualizada);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: "Erro ao atualizar autoridade." });
        }
    }

};
