import { useEffect, useState } from "react";



export function useFetch(param) {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getData() {
      setIsLoading(true);
      setError("");

      try {
        const res = await fetch(param);

        if (!res.ok) {
          throw new Error("something went wrong.");
        }

        const tempData = await res.json();
        setPosts(tempData);
      } catch (err) {
        console.log(err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    getData();
  }, [param]);

  console.log(posts);

  return {
    posts,
    isLoading,
    error,
  };
}
