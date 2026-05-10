import axios from "axios";

const API = axios.create({
  baseURL: "https://dummyjson.com/users",
});

export const getUsers = async (limit = 10, skip = 0) => {
  const response = await API.get(`?limit=${limit}&skip=${skip}`);
  return response.data;
};

export const searchUsers = async (query) => {
  const response = await API.get(`/search?q=${query}`);
  return response.data;
};

export const getUserById = async (id) => {
  const response = await API.get(`/${id}`);
  return response.data;
};

export const addUser = async (data) => {
  const response = await API.post("/add", data);
  return response.data;
};

export const updateUser = async (id, data) => {
  const response = await API.put(`/${id}`, data);
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await API.delete(`/${id}`);
  return response.data;
};