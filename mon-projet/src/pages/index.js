import { useRouter } from "next/router";
import { useState } from "react";

export default function Index() {

  // Router Next.js
  const router = useRouter();

  // State
  const [articles] = useState([
    "article1",
    "article2",
    "article3"
  ]);

  // Fonction de redirection
  const redirect = (slug) => {
    router.push({
      pathname: "/articles/[slug]",
      query: {
        slug,
      },
    });
  };

  return (
    <div>
      <ul>
        {articles.map((article) => (
          <li
            onClick={() => redirect(article)}
          >
            {article}
          </li>
        ))}
      </ul>
    </div>
  );
}