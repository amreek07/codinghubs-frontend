import axios from "../lib/axios";
import { useQuery } from "@tanstack/react-query";


export const getFeaturedCourse = async () => {
    const response = await axios.get("/course/featured");
    const courses = Array.isArray(response.data.data) ? response.data.data : [];
    return courses.slice(0, 6);
};


export const useFeaturedCourse = () => {
    return useQuery({
        queryKey: ["featured-course"],
        queryFn: getFeaturedCourse,
    });
};