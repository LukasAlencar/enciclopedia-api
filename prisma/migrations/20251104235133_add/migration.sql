-- CreateTable
CREATE TABLE `usuario` (
    `idUsuario` INTEGER NOT NULL AUTO_INCREMENT,
    `username` VARCHAR(191) NULL,
    `email` VARCHAR(191) NOT NULL,
    `senha` VARCHAR(191) NOT NULL,
    `ativo` INTEGER NULL,
    `dataCadastro` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `usuario_email_key`(`email`),
    PRIMARY KEY (`idUsuario`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pessoa` (
    `idPessoa` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(191) NULL,
    `sobrenome` VARCHAR(191) NULL,
    `dataNascimento` VARCHAR(191) NULL,
    `dataFalecimento` VARCHAR(191) NULL,
    `localNascimento` VARCHAR(191) NULL,
    `localFalecimento` VARCHAR(191) NULL,
    `tituloHonra` VARCHAR(191) NULL,
    `ocupacao` VARCHAR(191) NULL,
    `artigo` VARCHAR(191) NULL,
    `idUsuarioCriador` INTEGER NULL,
    `ativo` INTEGER NULL,
    `dataCriacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `imagem` VARCHAR(191) NULL,

    PRIMARY KEY (`idPessoa`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `edicao` (
    `idEdicao` INTEGER NOT NULL AUTO_INCREMENT,
    `idUsuarioEditor` INTEGER NULL,
    `idPessoaEditada` INTEGER NULL,
    `textoEdicao` VARCHAR(191) NULL,
    `dataEdicao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`idEdicao`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `pessoa` ADD CONSTRAINT `pessoa_idUsuarioCriador_fkey` FOREIGN KEY (`idUsuarioCriador`) REFERENCES `usuario`(`idUsuario`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `edicao` ADD CONSTRAINT `edicao_idUsuarioEditor_fkey` FOREIGN KEY (`idUsuarioEditor`) REFERENCES `usuario`(`idUsuario`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `edicao` ADD CONSTRAINT `edicao_idPessoaEditada_fkey` FOREIGN KEY (`idPessoaEditada`) REFERENCES `pessoa`(`idPessoa`) ON DELETE SET NULL ON UPDATE CASCADE;
