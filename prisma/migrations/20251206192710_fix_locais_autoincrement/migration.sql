ALTER TABLE `locais` DROP FOREIGN KEY `locais_entidadeNacional_fkey`;

ALTER TABLE `postagemforum` DROP FOREIGN KEY `postagemforum_assuntoLocal_fkey`;

ALTER TABLE `locais` MODIFY COLUMN `idLocal` INT NOT NULL AUTO_INCREMENT;

ALTER TABLE `locais` 
  ADD CONSTRAINT `locais_entidadeNacional_fkey` 
    FOREIGN KEY (`entidadeNacional`) REFERENCES `locais`(`idLocal`) 
    ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE `postagemforum` 
  ADD CONSTRAINT `postagemforum_assuntoLocal_fkey` 
    FOREIGN KEY (`assuntoLocal`) REFERENCES `locais`(`idLocal`) 
    ON DELETE SET NULL ON UPDATE CASCADE;
