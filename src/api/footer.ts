import axios from "../lib/axios";
import { useQuery } from "@tanstack/react-query";

export type FooterLink = {
  id: string;
  label: string;
  href: string;
};

export type FooterData = {
  id: string;
  instituteName: string;
  tagline: string;
  quickLinks: FooterLink[];
  popularCourses: FooterLink[];
  address: string;
  phone: string;
  email: string;
  facebook: string;
  instagram: string;
  youtube: string;
  copyright: string;
};

type FooterResponse = {
  statusCode: number;
  data: { footer: FooterData };
  success: boolean;
  message: string;
};

export const getFooter = async () => {
  const response = await axios.get<FooterResponse>("/footer");
  return response.data.data.footer;
};

export const useFooter = () => {
  return useQuery({
    queryKey: ["footer"],
    queryFn: getFooter,
  });
};
