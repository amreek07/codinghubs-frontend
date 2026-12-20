export type Pagination = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

function toNumber(value: unknown, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function toBool(value: unknown) {
  return value === true || value === "true" || value === 1 || value === "1";
}

export function normalizePagination(
  raw: Partial<Pagination> | null | undefined,
  fallbackPage = 1,
  fallbackLimit = 10,
): Pagination {
  const page = toNumber(raw?.page, fallbackPage);
  const limit = toNumber(raw?.limit, fallbackLimit);
  const total = toNumber(raw?.total, 0);
  const totalPages = toNumber(
    raw?.totalPages,
    limit > 0 ? Math.ceil(total / limit) : 0,
  );

  return {
    total,
    page,
    limit,
    totalPages,
    hasNextPage: toBool(raw?.hasNextPage) || (totalPages > 0 && page < totalPages),
    hasPreviousPage: toBool(raw?.hasPreviousPage) || page > 1,
  };
}

export function getNextPageNumber(pagination?: Pagination) {
  if (!pagination?.hasNextPage) return undefined;
  return pagination.page + 1;
}

export function queryParams(
  page: number,
  limit: number,
  extra: Record<string, string | number | undefined> = {},
) {
  const params: Record<string, string> = {
    page: String(page),
    limit: String(limit),
  };

  for (const [key, value] of Object.entries(extra)) {
    if (value === undefined || value === "") continue;
    params[key] = String(value);
  }

  return params;
}
