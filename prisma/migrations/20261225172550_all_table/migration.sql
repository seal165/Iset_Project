/*
  Warnings:

  - The primary key for the `categories` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `uuid` on the `categories` table. All the data in the column will be lost.
  - The primary key for the `locations` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `uuid` on the `locations` table. All the data in the column will be lost.
  - The primary key for the `log` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `uuid` on the `log` table. All the data in the column will be lost.
  - The primary key for the `stock_list` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `uuid` on the `stock_list` table. All the data in the column will be lost.
  - The primary key for the `users` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `uuid` on the `users` table. All the data in the column will be lost.
  - The required column `id` was added to the `categories` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - The required column `id` was added to the `locations` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - The required column `id` was added to the `log` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - The required column `id` was added to the `stock_list` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - The required column `id` was added to the `users` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.

*/
-- DropForeignKey
ALTER TABLE `categories` DROP FOREIGN KEY `categories_user_id_fkey`;

-- DropForeignKey
ALTER TABLE `locations` DROP FOREIGN KEY `locations_user_id_fkey`;

-- DropForeignKey
ALTER TABLE `log` DROP FOREIGN KEY `log_stock_list_id_fkey`;

-- DropForeignKey
ALTER TABLE `stock_list` DROP FOREIGN KEY `stock_list_category_id_fkey`;

-- DropForeignKey
ALTER TABLE `stock_list` DROP FOREIGN KEY `stock_list_location_id_fkey`;

-- DropForeignKey
ALTER TABLE `stock_list` DROP FOREIGN KEY `stock_list_user_id_fkey`;

-- DropIndex
DROP INDEX `categories_user_id_fkey` ON `categories`;

-- DropIndex
DROP INDEX `locations_user_id_fkey` ON `locations`;

-- DropIndex
DROP INDEX `log_stock_list_id_fkey` ON `log`;

-- DropIndex
DROP INDEX `stock_list_category_id_fkey` ON `stock_list`;

-- DropIndex
DROP INDEX `stock_list_location_id_fkey` ON `stock_list`;

-- DropIndex
DROP INDEX `stock_list_user_id_fkey` ON `stock_list`;

-- AlterTable
ALTER TABLE `categories` DROP PRIMARY KEY,
    DROP COLUMN `uuid`,
    ADD COLUMN `id` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `locations` DROP PRIMARY KEY,
    DROP COLUMN `uuid`,
    ADD COLUMN `id` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `log` DROP PRIMARY KEY,
    DROP COLUMN `uuid`,
    ADD COLUMN `id` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `stock_list` DROP PRIMARY KEY,
    DROP COLUMN `uuid`,
    ADD COLUMN `id` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `users` DROP PRIMARY KEY,
    DROP COLUMN `uuid`,
    ADD COLUMN `id` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AddForeignKey
ALTER TABLE `categories` ADD CONSTRAINT `categories_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `locations` ADD CONSTRAINT `locations_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `stock_list` ADD CONSTRAINT `stock_list_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `stock_list` ADD CONSTRAINT `stock_list_location_id_fkey` FOREIGN KEY (`location_id`) REFERENCES `locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `stock_list` ADD CONSTRAINT `stock_list_category_id_fkey` FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `log` ADD CONSTRAINT `log_stock_list_id_fkey` FOREIGN KEY (`stock_list_id`) REFERENCES `stock_list`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
