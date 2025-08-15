/* Indexes migration */
CREATE INDEX idx_users_username ON Users(username);
CREATE INDEX idx_posts_userId ON Posts(userId);
CREATE INDEX idx_comments_postId_userId ON Comments(postId, userId);
CREATE INDEX idx_profileDecorations_userId ON ProfileDecorations(userId);