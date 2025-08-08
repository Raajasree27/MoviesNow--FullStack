import { axiosInstance } from ".";

// Add a theatre
export const AddTheatre = async (payload) => {
  try {
    const response = await axiosInstance.post("/api/theatres/add-theatre", payload);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// Get all theatres
export const GetAllTheatres = async () => {
  try {
    const response = await axiosInstance.get("/api/theatres/get-all-theatres");
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};
// get all theatres by owner
export const GetAllTheatresByOwner = async (payload) => {
  try {
    const response = await axiosInstance.post(
      "/api/theatres/get-all-theatres-by-owner",
      payload
    );
    return response.data;
  } catch (error) {
    return error.response;
  }
};
// Update a theatre
export const UpdateTheatre = async (payload) => {
  try {
    const response = await axiosInstance.post("/api/theatres/update-theatre", payload);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// Delete a theatre
export const DeleteTheatre = async (payload) => {
  try {
    const response = await axiosInstance.post("/api/theatres/delete-theatre", payload);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// Add a show
export const AddShow = async (payload) => {
  try {
    const response = await axiosInstance.post("/api/theatres/add-show", payload);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// Get all shows for a theatre
export const GetAllShowsByTheatre = async (payload) => {
  try {
    const response = await axiosInstance.post("/api/theatres/get-all-shows-by-theatre", payload);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// Delete a show
export const DeleteShow = async (payload) => {
  try {
    const response = await axiosInstance.post("/api/theatres/delete-show", payload);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// Get all theatres showing a movie
export const GetAllTheatresByMovie = async (payload) => {
  try {
    const response = await axiosInstance.post("/api/theatres/get-all-theatres-by-movie", payload);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// Get show by ID
export const GetShowById = async (payload) => {
  try {
    const response = await axiosInstance.post("/api/theatres/get-show-by-id", payload);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};
