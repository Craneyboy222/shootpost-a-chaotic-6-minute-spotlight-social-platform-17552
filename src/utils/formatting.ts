export const formatUsername = (username: string): string => {
  return username.trim().toLowerCase();
};

export const formatContentToHtml = (content: string): string => {
  return content.replace(/\n/g, '<br>');
};

export const sanitizeHtml = (html: string): string => {
  // Implement a sanitization library like DOMPurify
  return DOMPurify.sanitize(html);
};