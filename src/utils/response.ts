/* Response utilities */
export const successResponse = (res, data, message = 'Success') => {
  return res.status(200).json({
    status: 'success',
    message,
    data
  });
};

export const errorResponse = (res, error, message = 'An error occurred') => {
  return res.status(500).json({
    status: 'error',
    message,
    error: error.message || error
  });
};