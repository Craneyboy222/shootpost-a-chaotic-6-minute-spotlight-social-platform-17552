import Bull from 'bull';

const queue = new Bull('task-queue', {
  redis: { host: 'localhost', port: 6379 }
});

export const addTaskToQueue = async (taskName: string, data: any) => {
  try {
    await queue.add(taskName, data);
  } catch (error) {
    console.error('Queue add task error:', error);
  }
};

export const processQueue = (taskName: string, processFunction: (job: any) => Promise<void>) => {
  queue.process(taskName, async (job) => {
    try {
      await processFunction(job);
    } catch (error) {
      console.error('Queue processing error:', error);
    }
  });
};