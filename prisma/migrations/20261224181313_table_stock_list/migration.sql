-- CreateTable
CREATE TABLE `stock_list` (
    `uuid` VARCHAR(191) NOT NULL,
    `user_id` VARCHAR(191) NOT NULL,
    `location_id` VARCHAR(191) NOT NULL,
    `category_id` VARCHAR(191) NOT NULL,
    `item_code` VARCHAR(50) NOT NULL,
    `name` VARCHAR(255) NOT NULL,
    `quantity` INTEGER NOT NULL,
    `status` ENUM('Baik', 'Rusak', 'Hilang') NOT NULL DEFAULT 'Baik',
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `update_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`uuid`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `stock_list` ADD CONSTRAINT `stock_list_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`uuid`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `stock_list` ADD CONSTRAINT `stock_list_location_id_fkey` FOREIGN KEY (`location_id`) REFERENCES `locations`(`uuid`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `stock_list` ADD CONSTRAINT `stock_list_category_id_fkey` FOREIGN KEY (`category_id`) REFERENCES `categories`(`uuid`) ON DELETE CASCADE ON UPDATE CASCADE;
