/*
  Warnings:

  - You are about to drop the column `dataFalecimento` on the `pessoa` table. All the data in the column will be lost.
  - You are about to drop the column `dataNascimento` on the `pessoa` table. All the data in the column will be lost.
  - You are about to drop the column `localFalecimento` on the `pessoa` table. All the data in the column will be lost.
  - You are about to drop the column `localNascimento` on the `pessoa` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `pessoa` DROP COLUMN `dataFalecimento`,
    DROP COLUMN `dataNascimento`,
    DROP COLUMN `localFalecimento`,
    DROP COLUMN `localNascimento`;

-- CreateTable
CREATE TABLE `autoridade` (
    `id_autoridade` INTEGER NOT NULL AUTO_INCREMENT,
    `nomeCompleto` VARCHAR(300) NULL,
    `nome` VARCHAR(300) NOT NULL,
    `sobrenome` VARCHAR(300) NULL,
    `dataNascimento` VARCHAR(30) NULL,
    `localNascimento` VARCHAR(300) NULL,
    `dataFalecimento` VARCHAR(300) NULL,
    `localFalecimento` VARCHAR(300) NULL,
    `dataAtualizacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id_autoridade`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `locais` (
    `idLocal` INTEGER NOT NULL,
    `nomeLocal` VARCHAR(300) NULL,
    `nomeAlternativo` VARCHAR(500) NULL,
    `dataFundacao` VARCHAR(100) NULL,
    `dataDissolucao` VARCHAR(100) NULL,
    `entidadeNacional` INTEGER NULL,

    PRIMARY KEY (`idLocal`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `perfilforum` (
    `idPerfil` INTEGER NOT NULL AUTO_INCREMENT,
    `usuarioId` INTEGER NULL,
    `nivelPerfil` INTEGER NULL,
    `numeroEdicoes` INTEGER NULL,
    `pessoasCriadas` INTEGER NULL,
    `assuntoInteresse1` VARCHAR(300) NULL,
    `assuntoInteresse2` VARCHAR(300) NULL,
    `assuntoInteresse3` VARCHAR(300) NULL,
    `assuntoInteresse4` VARCHAR(300) NULL,
    `medalha1` VARCHAR(500) NULL,
    `legendaMedalha1` VARCHAR(500) NULL,
    `medalha2` VARCHAR(500) NULL,
    `legendaMedalha2` VARCHAR(500) NULL,
    `medalha3` VARCHAR(500) NULL,
    `legendaMedalha3` VARCHAR(500) NULL,
    `medalha4` VARCHAR(500) NULL,
    `legendaMedalha4` VARCHAR(500) NULL,
    `medalha5` VARCHAR(500) NULL,
    `legendaMedalha5` VARCHAR(500) NULL,
    `imagemPerfil` VARCHAR(500) NULL,
    `ativo` INTEGER NULL,

    PRIMARY KEY (`idPerfil`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `postagemforum` (
    `idPost` INTEGER NOT NULL AUTO_INCREMENT,
    `usuarioAutor` INTEGER NULL,
    `assuntoPessoa` INTEGER NULL,
    `assuntoLocal` INTEGER NULL,
    `assunto` VARCHAR(191) NULL,
    `post` VARCHAR(191) NULL,
    `imagem` VARCHAR(191) NULL,
    `ativo` INTEGER NULL,
    `dataPost` TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),

    PRIMARY KEY (`idPost`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `locais` ADD CONSTRAINT `locais_entidadeNacional_fkey` FOREIGN KEY (`entidadeNacional`) REFERENCES `locais`(`idLocal`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `perfilforum` ADD CONSTRAINT `perfilforum_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuario`(`idUsuario`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `postagemforum` ADD CONSTRAINT `postagemforum_usuarioAutor_fkey` FOREIGN KEY (`usuarioAutor`) REFERENCES `usuario`(`idUsuario`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `postagemforum` ADD CONSTRAINT `postagemforum_assuntoPessoa_fkey` FOREIGN KEY (`assuntoPessoa`) REFERENCES `autoridade`(`id_autoridade`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `postagemforum` ADD CONSTRAINT `postagemforum_assuntoLocal_fkey` FOREIGN KEY (`assuntoLocal`) REFERENCES `locais`(`idLocal`) ON DELETE SET NULL ON UPDATE CASCADE;
