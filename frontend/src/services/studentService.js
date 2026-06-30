
import axios from "axios";

// The base URL points to the Express backend.
const API_URL = "http://localhost:5000/api";

export const getStudents = () => axios.get(`${API_URL}/students`);

export const createStudent = (student) => axios.post(`${API_URL}/students`, student);

export const updateStudent = (studentId, student) => {
  return axios.put(`${API_URL}/students/${studentId}`, student);
};

export const deleteStudent = (studentId) => {
  return axios.delete(`${API_URL}/students/${studentId}`);
};