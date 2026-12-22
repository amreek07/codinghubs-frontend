import axios from "../lib/axios";
import { useQuery } from "@tanstack/react-query";

export type HomeStat = {
  id: string;
  value: string;
  label: string;
};

export type HomeContent = {
  id: string;
  logo?: string;
  heroImage?: string;
  badgeText: string;
  heading: string;
  headingHighlight: string;
  description: string;
  recognition: string;
  rating: string;
  scholarship: string;
  stats: HomeStat[];
};

type HomeResponse = {
  statusCode: number;
  data: { home: HomeContent };
  success: boolean;
  message: string;
};

export const getHome = async () => {
  const response = await axios.get<HomeResponse>("/home");
  return response.data?.data?.home ?? null;
};

export const useHome = () => {
  return useQuery({
    queryKey: ["home"],
    queryFn: getHome,
  });
};
