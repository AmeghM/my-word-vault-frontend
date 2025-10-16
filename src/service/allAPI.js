import commonAPI from "./commonAPI";
import BASEURL from "./serverURL";

// register
export const regUserAPI = async (user) => {
  return await commonAPI("POST", `${BASEURL}/users`, user);
};

// get users
export const getUsersAPI = async () => {
  return await commonAPI("GET", `${BASEURL}/users`, {});
};

// add word
export const addWordAPI = async (word) => {
  return await commonAPI("POST", `${BASEURL}/all-words`, word);
};

// get word
export const getWordAPI = async (id) => {
  return await commonAPI("GET", `${BASEURL}/all-words/${id}`, {});
};

// get all words
export const getAllWordsAPI = async () => {
  return await commonAPI("GET", `${BASEURL}/all-words`, {});
};

// update word
export const updateWordAPI = async (id, reqBody) => {
  return await commonAPI("PUT", `${BASEURL}/all-words/${id}`, reqBody);
};

// delete word
export const deleteWordAPI = async (id) => {
  return await commonAPI("DELETE", `${BASEURL}/all-words/${id}`, {});
};
