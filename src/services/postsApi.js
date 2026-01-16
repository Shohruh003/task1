import axios from "axios";

export const postsApi = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
});

export const fetchPostsApi = (page, limit) => {
  return postsApi.get("/posts", {
    params: { _page: page, _limit: limit },
  });
};
