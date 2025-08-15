/* Common types */

/**
 * Represents pagination information for API requests.
 */
export interface Pagination {
  page: number;
  pageSize: number;
}

/**
 * Represents a search query.
 */
export interface SearchQuery {
  term: string;
  filter?: 'users' | 'posts';
}