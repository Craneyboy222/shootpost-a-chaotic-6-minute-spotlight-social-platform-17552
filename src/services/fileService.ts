import AWS from 'aws-sdk';
import multer from 'multer';
import multerS3 from 'multer-s3';

AWS.config.update({
  accessKeyId: 'your_access_key_id',
  secretAccessKey: 'your_secret_access_key',
  region: 'your_region',
});

const s3 = new AWS.S3();

/**
 * File service to handle file uploads to S3.
 */
export class FileService {
  /**
   * Configure multer to upload files to S3.
   */
  public static upload = multer({
    storage: multerS3({
      s3,
      bucket: 'your_bucket_name',
      acl: 'public-read',
      key: function (req, file, cb) {
        cb(null, Date.now().toString() + '-' + file.originalname);
      },
    }),
  });
}