/*
  Warnings:

  - A unique constraint covering the columns `[usuarioId]` on the table `perfilforum` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `perfilforum` ADD COLUMN `apelidoPublico` VARCHAR(100) NULL,
    ADD COLUMN `bio` VARCHAR(500) NULL,
    MODIFY `nivelPerfil` INTEGER NULL DEFAULT 1,
    MODIFY `numeroEdicoes` INTEGER NULL DEFAULT 0,
    MODIFY `pessoasCriadas` INTEGER NULL DEFAULT 0,
    MODIFY `ativo` INTEGER NULL DEFAULT 1;

-- CreateIndex
CREATE UNIQUE INDEX `perfilforum_usuarioId_key` ON `perfilforum`(`usuarioId`);
