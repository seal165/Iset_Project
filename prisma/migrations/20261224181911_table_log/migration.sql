-- CreateTable
CREATE TABLE `log` (
    `uuid` VARCHAR(191) NOT NULL,
    `stock_list_id` VARCHAR(191) NOT NULL,
    `activity` VARCHAR(255) NOT NULL,
    `note` VARCHAR(255) NOT NULL,
    `image` VARCHAR(255) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`uuid`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `log` ADD CONSTRAINT `log_stock_list_id_fkey` FOREIGN KEY (`stock_list_id`) REFERENCES `stock_list`(`uuid`) ON DELETE CASCADE ON UPDATE CASCADE;
