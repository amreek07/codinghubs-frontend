import axios from "../lib/axios";
import { useQuery } from "@tanstack/react-query";

export type ActiveCategory = {
  _id: string;
  name: string;
  description?: string;
  isActive: boolean;
};

type CategoriesResponse = {
  statusCode: number;
  data: ActiveCategory[];
  success: boolean;
  message: string;
};

export const getActiveCategories = async () => {
  const response = await axios.get<CategoriesResponse>("/category/active");
  return Array.isArray(response.data.data) ? response.data.data : [];
};

export const useActiveCategories = () => {
  return useQuery({
    queryKey: ["active-categories"],
    queryFn: getActiveCategories,
  });
};
