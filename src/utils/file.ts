/* File utilities */
import fs from 'fs';
import path from 'path';

export const saveFile = async (file, directory) => {
  const filePath = path.join(directory, file.originalname);
  try {
    await fs.promises.writeFile(filePath, file.buffer);
    return filePath;
  } catch (error) {
    throw new Error('Failed to save file.');
  }
};

export const deleteFile = async (filePath) => {
  try {
    await fs.promises.unlink(filePath);
  } catch (error) {
    throw new Error('Failed to delete file.');
  }
};