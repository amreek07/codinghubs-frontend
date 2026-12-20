import axios from "../lib/axios";
import { useQuery } from "@tanstack/react-query";

export type Review = {
  id: string;
  rating: number;
  review: string;
  reviewedBy: string;
  courseName: string;
  createdAt?: string;
  updatedAt?: string;
};

type ReviewsResponse = {
  statusCode: number;
  data: {
    reviews: Review[];
    pagination?: {
      total: number;
      page: number;
      limit: number;
      totalPages: number;
      hasNextPage: boolean;
      hasPreviousPage: boolean;
    };
  };
  success: boolean;
  message: string;
};

export const getReviews = async () => {
  const response = await axios.get<ReviewsResponse>("/review", {
    params: { page: "1", limit: "3" },
  });
  const reviews = Array.isArray(response.data.data?.reviews) ? response.data.data.reviews : [];
  return reviews.slice(0, 3);
};

export const useReviews = () => {
  return useQuery({
    queryKey: ["reviews", "home"],
    queryFn: getReviews,
  });
};
