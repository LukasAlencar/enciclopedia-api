import type { Request, Response } from "express";
import { prisma } from "../services/prisma";

export const localController = {
    async create(req: Request, res: Response) {
        try {
            const {
                nomeLocal,
                nomeAlternativo,
                dataFundacao,
                dataDissolucao,
                entidadeNacional
            } = req.body;

            const novoLocal = await prisma.locais.create({
                data: {
                    nomeLocal,
                    nomeAlternativo,
                    dataFundacao,
                    dataDissolucao,
                    entidadeNacional,
                },
            });

            console.log(novoLocal);

            return res.status(201).json(novoLocal);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: "Erro ao criar local." });
        }
    },
    async getAll(req: Request, res: Response) {
        try {
            const locais = await prisma.locais.findMany({
                select: {
                    idLocal: true,
                    nomeLocal: true,
                },
                orderBy: { nomeLocal: "asc" }
            });

            const nameAndIdLocais = locais.map(a => ({
                id: a.idLocal,
                nome: a.nomeLocal
            }
            ));

            res.json(nameAndIdLocais);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Erro ao buscar locais" });
        }
    },
    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;

            const local = await prisma.locais.findUnique({
                where: {
                    idLocal: Number(id),
                },
            });

            if (!local) {
                return res.status(404).json({ error: "Local não encontrado" });
            }

            res.json(local);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Erro ao buscar local" });
        }
    },

    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;

            const {
                nomeLocal,
                nomeAlternativo,
                dataFundacao,
                dataDissolucao,
                entidadeNacional,
            } = req.body;

            const localAtualizado = await prisma.locais.update({
                where: {
                    idLocal: Number(id),
                },
                data: {
                    nomeLocal,
                    nomeAlternativo,
                    dataFundacao,
                    dataDissolucao,
                    entidadeNacional: entidadeNacional
                        ? Number(entidadeNacional)
                        : null,
                },
            });

            res.json(localAtualizado);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Erro ao atualizar local" });
        }
    },
};
