import Queue from 'bull';

/**
 * Queue service to handle job processing.
 */
export class QueueService {
  private static jobQueue = new Queue('jobQueue');

  /**
   * Add a job to the queue.
   * @param data Job data
   */
  public static async addJob(data: any) {
    try {
      await this.jobQueue.add(data);
    } catch (error) {
      console.error('Error in QueueService.addJob:', error);
    }
  }

  /**
   * Process jobs in the queue.
   */
  public static processJobs() {
    this.jobQueue.process(async (job) => {
      console.log('Processing job:', job.data);
      // Add job processing logic here
    });
  }
}