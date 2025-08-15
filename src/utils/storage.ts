import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export const uploadFile = async (bucket: string, key: string, body: Buffer, contentType: string) => {
  try {
    await s3.upload({ Bucket: bucket, Key: key, Body: body, ContentType: contentType }).promise();
  } catch (error) {
    console.error('S3 upload error:', error);
  }
};

export const deleteFile = async (bucket: string, key: string) => {
  try {
    await s3.deleteObject({ Bucket: bucket, Key: key }).promise();
  } catch (error) {
    console.error('S3 delete error:', error);
  }
};