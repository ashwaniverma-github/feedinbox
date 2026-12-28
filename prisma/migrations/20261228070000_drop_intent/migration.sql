-- Removes the Why-Not-Buy (high-intent) feature. DESTRUCTIVE: every stored
-- Why-Not-Buy response is deleted. Export anything worth keeping before running.
-- The application does not depend on this having run, so deploy the code first.

-- DropTable
DROP TABLE "IntentResponse";

-- AlterTable
ALTER TABLE "Project" DROP COLUMN "lastIntentDigestAt";
