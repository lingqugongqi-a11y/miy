CREATE TABLE `timelapses` (
	`id` int AUTO_INCREMENT NOT NULL,
	`albumId` int NOT NULL,
	`userId` int NOT NULL,
	`url` text NOT NULL,
	`publicId` varchar(255) NOT NULL,
	`duration` int,
	`frameCount` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `timelapses_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `timelapses` ADD CONSTRAINT `timelapses_albumId_fk` FOREIGN KEY (`albumId`) REFERENCES `albums`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `timelapses` ADD CONSTRAINT `timelapses_userId_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;