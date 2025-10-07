-- CreateEnum
CREATE TYPE "job_requisition_status" AS ENUM ('DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'REJECTED', 'OPEN', 'CLOSED', 'FILLED', 'CANCELLED');

-- CreateTable
CREATE TABLE "job_requisition" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "department" VARCHAR(100) NOT NULL,
    "location" VARCHAR(100) NOT NULL,
    "jobType" VARCHAR(50) NOT NULL,
    "description" TEXT NOT NULL,
    "requirements" TEXT NOT NULL,
    "salaryRange" VARCHAR(100),
    "status" "job_requisition_status" NOT NULL DEFAULT 'DRAFT',
    "createdById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "job_requisition_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "job_requisition" ADD CONSTRAINT "job_requisition_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
