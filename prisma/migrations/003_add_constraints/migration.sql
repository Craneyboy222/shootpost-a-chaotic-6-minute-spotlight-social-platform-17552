/* Constraints migration */
ALTER TABLE Users ADD CONSTRAINT chk_username CHECK (username ~ '^[a-zA-Z0-9_]{3,30}$');
ALTER TABLE Posts ADD CONSTRAINT chk_contentType CHECK (contentType IN ('text', 'image', 'video'));
ALTER TABLE ProfileDecorations ADD CONSTRAINT chk_type CHECK (type IN ('art', 'sticker', 'banner'));