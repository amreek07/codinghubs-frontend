import axios from "../lib/axios";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getNextPageNumber, normalizePagination, queryParams } from "../lib/pagination";

export const GALLERY_PAGE_SIZE = 9;

export type GalleryItem = {
  id: string;
  title: string;
  image: string;
};

export type GalleryPagination = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type GalleryPage = {
  gallery: GalleryItem[];
  pagination: GalleryPagination;
};

type GalleryResponse = {
  statusCode: number;
  data: GalleryPage;
  success: boolean;
  message: string;
};

export const getGallery = async ({
  page,
  limit = GALLERY_PAGE_SIZE,
}: {
  page: number;
  limit?: number;
}) => {
  const response = await axios.get<GalleryResponse>("/gallery", {
    params: queryParams(page, limit),
  });
  const payload = response.data?.data;
  return {
    gallery: payload?.gallery ?? [],
    pagination: normalizePagination(payload?.pagination, page, limit),
  };
};

export const useGallery = () => {
  return useInfiniteQuery({
    queryKey: ["gallery", GALLERY_PAGE_SIZE],
    queryFn: ({ pageParam }) =>
      getGallery({
        page: pageParam,
        limit: GALLERY_PAGE_SIZE,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => getNextPageNumber(lastPage?.pagination),
  });
};
