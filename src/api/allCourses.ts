import axios from "../lib/axios";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getNextPageNumber, normalizePagination, queryParams } from "../lib/pagination";

export const COURSE_PAGE_SIZE = 6;

export type CourseDuration = {
  value: number;
  unit: string;
};

export type CourseFees = {
  price: number;
  offerPrice: number;
  currency: string;
};

export type CourseCategory = {
  _id: string;
  name: string;
  isActive: boolean;
};

export type ApiCourse = {
  _id: string;
  title: string;
  description: string;
  category: CourseCategory;
  eligibility: string;
  duration: CourseDuration;
  fees: CourseFees;
  isFeatured: boolean;
  isPublished: boolean;
  isActive: boolean;
};

export type CoursesPagination = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type CoursesPage = {
  courses: ApiCourse[];
  pagination: CoursesPagination;
};

type CoursesResponse = {
  statusCode: number;
  data: CoursesPage;
  success: boolean;
  message: string;
};

export const getAllCourses = async ({
  page,
  limit = COURSE_PAGE_SIZE,
  search,
  category,
}: {
  page: number;
  limit?: number;
  search?: string;
  category?: string;
}) => {
  const response = await axios.get<CoursesResponse>("/course/active", {
    params: queryParams(page, limit, { search, category }),
  });
  const payload = response.data?.data;
  return {
    courses: payload?.courses ?? [],
    pagination: normalizePagination(payload?.pagination, page, limit),
  };
};

export const useAllCourses = (search = "", category = "") => {
  return useInfiniteQuery({
    queryKey: ["all-courses", search, category, COURSE_PAGE_SIZE],
    queryFn: ({ pageParam }) =>
      getAllCourses({
        page: pageParam,
        limit: COURSE_PAGE_SIZE,
        search: search || undefined,
        category: category || undefined,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => getNextPageNumber(lastPage?.pagination),
  });
};

export const getActiveCourseList = async () => {
  const page = await getAllCourses({ page: 1, limit: 100 });
  return page.courses ?? [];
};

export const useActiveCourseList = () => {
  return useQuery({
    queryKey: ["active-course-list"],
    queryFn: getActiveCourseList,
  });
};
