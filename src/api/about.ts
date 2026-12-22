import axios from "../lib/axios";
import { useQuery } from "@tanstack/react-query";

export type AboutContent = {
  id: string;
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  storyImage: string;
  storyEyebrow: string;
  storyTitle: string;
  storyBody: string;
  missionTitle: string;
  missionText: string;
  valuesTitle: string;
  valuesText: string;
};

type AboutResponse = {
  statusCode: number;
  data: { about: AboutContent };
  success: boolean;
  message: string;
};

export const getAbout = async () => {
  const response = await axios.get<AboutResponse>("/about");
  return response.data?.data?.about ?? null;
};

export const useAbout = () => {
  return useQuery({
    queryKey: ["about"],
    queryFn: getAbout,
  });
};
