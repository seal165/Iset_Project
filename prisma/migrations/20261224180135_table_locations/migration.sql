-- CreateTable
CREATE TABLE `locations` (
    `uuid` VARCHAR(191) NOT NULL,
    `user_id` VARCHAR(191) NOT NULL,
    `building_name` VARCHAR(50) NOT NULL,
    `floor` INTEGER NOT NULL,
    `room_name` VARCHAR(50) NOT NULL,
    `table_number` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `locations_building_name_key`(`building_name`),
    UNIQUE INDEX `locations_room_name_key`(`room_name`),
    UNIQUE INDEX `locations_table_number_key`(`table_number`),
    PRIMARY KEY (`uuid`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `locations` ADD CONSTRAINT `locations_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`uuid`) ON DELETE CASCADE ON UPDATE CASCADE;
