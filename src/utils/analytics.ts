/* Analytics utilities */
import { v4 as uuidv4 } from 'uuid';

/**
 * Generate a unique identifier for tracking.
 * @returns A unique UUID.
 */
export function generateTrackingId(): string {
  return uuidv4();
}

/**
 * Log analytics data.
 * @param eventType The type of event (e.g., 'view', 'click').
 * @param data Additional data to log with the event.
 */
export function logEvent(eventType: string, data: any): void {
  console.log(`Event: ${eventType}`, data);
  // Here, you would send the data to an analytics service
}

/**
 * Calculate view count increment.
 * @param currentViews The current view count.
 * @returns The incremented view count.
 */
export function incrementViewCount(currentViews: number): number {
  if (typeof currentViews !== 'number' || currentViews < 0) {
    throw new Error('Invalid view count');
  }
  return currentViews + 1;
}