export interface QueryOptions {
  page: number;
  limit: number;
  offset: number;
  search: string;
}

export interface ProductQuery {
  page?: string;
  limit?: string;
  search?: string;
}

export const getQueryOptions = (query: ProductQuery): QueryOptions => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const offset = (page - 1) * limit;
  const search = query.search?.trim() || "";

  return {
    page,
    limit,
    offset,
    search,
  };
};
