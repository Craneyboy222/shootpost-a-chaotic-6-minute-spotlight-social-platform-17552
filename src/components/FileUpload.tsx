import React from 'react';
import PropTypes from 'prop-types';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  accept?: string;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, accept = '*', className = '' }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <input
      type="file"
      accept={accept}
      onChange={handleFileChange}
      className={`file-input ${className}`}
    />
  );
};

FileUpload.propTypes = {
  onFileSelect: PropTypes.func.isRequired,
  accept: PropTypes.string,
  className: PropTypes.string,
};

export default FileUpload;
