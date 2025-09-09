import { Worker } from 'bullmq';
import { PrismaClient } from '@prisma/client';
import { reviewDiff } from './services/gemini';
import { validateReviewResult } from './utils/validation';

const prisma = new PrismaClient();

const worker = new Worker('review', async (job) => {
  const { jobId, diff, repoId } = job.data;

  try {
    await prisma.reviewJob.update({
      where: { id: jobId },
      data: { status: 'processing' }
    });

    const result = await reviewDiff(diff, { repoId });

    if (!validateReviewResult(result)) {
      throw new Error('Invalid AI response format');
    }

    await prisma.reviewJob.update({
      where: { id: jobId },
      data: { status: 'completed', result }
    });
  } catch (error) {
    await prisma.reviewJob.update({
      where: { id: jobId },
      data: { status: 'failed', result: { error: error.message } }
    });
  }
}, {
  connection: { host: 'localhost', port: 6379 }
});

console.log('Worker started');
