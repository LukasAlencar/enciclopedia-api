-- AlterTable
ALTER TABLE `pessoa` ADD COLUMN `idAutoridade` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `pessoa` ADD CONSTRAINT `pessoa_idAutoridade_fkey` FOREIGN KEY (`idAutoridade`) REFERENCES `autoridade`(`id_autoridade`) ON DELETE SET NULL ON UPDATE CASCADE;
