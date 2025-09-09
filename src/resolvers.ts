import { PrismaClient } from '@prisma/client';
import { Queue } from 'bullmq';

const prisma = new PrismaClient();
const reviewQueue = new Queue('review', {
  connection: { host: 'localhost', port: 6379 }
});

export const resolvers = {
  Query: {
    jobStatus: async (_: any, { jobId }: { jobId: string }) =>
      prisma.reviewJob.findUnique({ where: { id: jobId } }),

    jobResult: async (_: any, { jobId }: { jobId: string }) =>
      prisma.reviewJob.findUnique({ where: { id: jobId } }),

    myJobs: async (_: any, __: any, { user }: any) =>
      prisma.reviewJob.findMany({ 
        where: { userId: user?.id },
        orderBy: { createdAt: 'desc' }
      })
  },

  Mutation: {
    createReviewJob: async (_: any, { diff, repoId }: any, { user }: any) => {
      if (!user) throw new Error('Unauthorized');

      const job = await prisma.reviewJob.create({
        data: { diff, repoId, userId: user.id }
      });

      await reviewQueue.add('review', { jobId: job.id, diff, repoId });
      return job;
    }
  }
};
