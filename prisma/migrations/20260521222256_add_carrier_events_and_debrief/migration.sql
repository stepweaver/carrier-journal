-- CreateTable
CREATE TABLE "CarrierEvent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "eventDate" DATETIME NOT NULL,
    "eventType" TEXT NOT NULL,
    "numericValue" REAL,
    "textValue" TEXT,
    "intensity" INTEGER,
    "isPrivate" BOOLEAN NOT NULL DEFAULT true,
    "source" TEXT NOT NULL DEFAULT 'field',
    "metadata" TEXT
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_DailyEntry" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "date" DATETIME NOT NULL,
    "routeEffort" INTEGER,
    "heatSafety" INTEGER,
    "hydrationGoal" INTEGER NOT NULL DEFAULT 64,
    "checkInDone" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "weightLbs" REAL,
    "milesWalked" REAL,
    "steps" INTEGER,
    "sleepHours" REAL,
    "soreness" INTEGER,
    "energy" INTEGER,
    "mood" INTEGER,
    "weather" TEXT,
    "temperatureF" REAL,
    "heatIndexF" REAL,
    "difficulty" INTEGER,
    "mailLoad" TEXT,
    "dogEncounter" BOOLEAN NOT NULL DEFAULT false,
    "rain" BOOLEAN NOT NULL DEFAULT false,
    "storm" BOOLEAN NOT NULL DEFAULT false,
    "snow" BOOLEAN NOT NULL DEFAULT false,
    "heatDay" BOOLEAN NOT NULL DEFAULT false,
    "enjoyedToday" BOOLEAN,
    "privateNote" TEXT,
    "publicNote" TEXT,
    "publishPublic" BOOLEAN NOT NULL DEFAULT false
);
INSERT INTO "new_DailyEntry" ("checkInDone", "createdAt", "date", "heatSafety", "hydrationGoal", "id", "routeEffort", "updatedAt") SELECT "checkInDone", "createdAt", "date", "heatSafety", "hydrationGoal", "id", "routeEffort", "updatedAt" FROM "DailyEntry";
DROP TABLE "DailyEntry";
ALTER TABLE "new_DailyEntry" RENAME TO "DailyEntry";
CREATE UNIQUE INDEX "DailyEntry_date_key" ON "DailyEntry"("date");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "CarrierEvent_eventDate_idx" ON "CarrierEvent"("eventDate");

-- CreateIndex
CREATE INDEX "CarrierEvent_eventDate_eventType_idx" ON "CarrierEvent"("eventDate", "eventType");
