import axios from "../lib/axios";
import { useInfiniteQuery } from "@tanstack/react-query";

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
    params: { page, limit },
  });
  const payload = response.data.data;
  return {
    gallery: payload?.gallery ?? [],
    pagination: payload?.pagination ?? {
      total: 0,
      page,
      limit,
      totalPages: 0,
      hasNextPage: false,
      hasPreviousPage: false,
    },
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
    getNextPageParam: (lastPage) => {
      const pagination = lastPage?.pagination;
      if (!pagination) return undefined;
      if (pagination.hasNextPage || pagination.page < pagination.totalPages) {
        return pagination.page + 1;
      }
      return undefined;
    },
  });
};
