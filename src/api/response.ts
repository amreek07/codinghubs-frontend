import axios from "../lib/axios";

export type ContactResponsePayload = {
  name: string;
  email: string;
  phone: string;
  responseType: "general";
  message: string;
};

export const submitContactResponse = async (payload: ContactResponsePayload) => {
  const response = await axios.post("/response", payload);
  return response.data;
};
