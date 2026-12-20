import axios from "../lib/axios";
import { useQuery } from "@tanstack/react-query";

export const getAllCourses = async () => {
    const response = await axios.get("/course");
    return response.data.data;
};

export const useAllCourses = () => {
    return useQuery({
        queryKey: ["all-courses"],
        queryFn: getAllCourses,
    });
};