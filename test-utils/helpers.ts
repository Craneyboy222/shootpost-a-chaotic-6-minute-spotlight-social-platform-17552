export const testResponse = (status, body) => {
  return {
    status,
    json: async () => body,
  };
};

export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));