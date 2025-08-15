/* Image utilities */
import sharp from 'sharp';

/**
 * Resize an image to the given width and height.
 * @param buffer The image buffer.
 * @param width The target width.
 * @param height The target height.
 * @returns A promise that resolves with the resized image buffer.
 */
export async function resizeImage(buffer: Buffer, width: number, height: number): Promise<Buffer> {
  try {
    return await sharp(buffer).resize(width, height).toBuffer();
  } catch (error) {
    console.error('Failed to resize image', error);
    throw new Error('Image processing error');
  }
}

/**
 * Convert an image to a different format.
 * @param buffer The image buffer.
 * @param format The target format (e.g., 'png', 'jpeg').
 * @returns A promise that resolves with the converted image buffer.
 */
export async function convertImageFormat(buffer: Buffer, format: string): Promise<Buffer> {
  try {
    return await sharp(buffer).toFormat(format).toBuffer();
  } catch (error) {
    console.error('Failed to convert image format', error);
    throw new Error('Image processing error');
  }
}