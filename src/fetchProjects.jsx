import { createClient } from "contentful";
import { useEffect, useState } from "react";

const client = createClient({
  space: "blfoo3a9hvzk",
  environment: "master",
  accessToken: import.meta.env.VITE_API_KEY,
});

export const useFetchProjects = () => {
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState([]);

  const getData = async () => {
    try {
      const response = await client.getEntries({ content_type: "projects" });
      // console.log(response);
      const result = response.items.map((item) => {
        const {
          sys: { id },
          fields: {
            title,
            url,
            image: {
              fields: {
                file: { url: imageUrl },
              },
            },
          },
        } = item;
        return { id, title, url, imageUrl };
      });

      setProjects(result);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return { loading, projects };
};
