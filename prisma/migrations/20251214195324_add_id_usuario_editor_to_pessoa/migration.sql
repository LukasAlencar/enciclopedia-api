-- AlterTable
ALTER TABLE `pessoa` ADD COLUMN `idUsuarioEditor` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `pessoa` ADD CONSTRAINT `pessoa_idUsuarioEditor_fkey` FOREIGN KEY (`idUsuarioEditor`) REFERENCES `usuario`(`idUsuario`) ON DELETE SET NULL ON UPDATE CASCADE;
