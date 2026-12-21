
-- AlterTable
ALTER TABLE "Course" ADD COLUMN     "components" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "images" TEXT[] DEFAULT ARRAY[]::TEXT[];

