-- AlterTable
ALTER TABLE `postagemforum` ADD COLUMN `parentId` INTEGER NULL;

-- CreateIndex
CREATE INDEX `postagemforum_parentId_idx` ON `postagemforum`(`parentId`);

-- AddForeignKey
ALTER TABLE `postagemforum` ADD CONSTRAINT `postagemforum_parentId_fkey` FOREIGN KEY (`parentId`) REFERENCES `postagemforum`(`idPost`) ON DELETE SET NULL ON UPDATE CASCADE;

-- RenameIndex
ALTER TABLE `postagemforum` RENAME INDEX `postagemforum_usuarioAutor_fkey` TO `postagemforum_usuarioAutor_idx`;
