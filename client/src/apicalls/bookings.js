import { axiosInstance } from ".";

// Make mock payment
export const MakePayment = async () => {
  try {
    const response = await axiosInstance.post("/api/bookings/mock-payment");
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// Book show tickets
export const BookShowTickets = async (payload) => {
  try {
    const response = await axiosInstance.post("/api/bookings/book-show", payload);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// Get all bookings of the logged-in user
export const GetBookingsOfUser = async () => {
  try {
    const response = await axiosInstance.get("/api/bookings/get-bookings");
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};
