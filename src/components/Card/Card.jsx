// React
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Styles
import styles from "./Card.module.css";

const Card = ({
  graphicId,
  graphicTitle,
  graphicDescription,
  graphicAuthor 
}) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data?.type !== "tikz-ready") return;
      if (event.data.id === graphicId) {
        setIsLoading(false);
      }
    };

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [graphicId]);

  return (
    <Link
      to={`/editor?id=${graphicId}`}
      className={styles.card}
    >
      <div className={styles.iframeWrapper}>
        {isLoading && (
          <div className={styles.loading}>
            Loading...
          </div>
        )}
        <iframe
          className={styles.cardViewer}
          src={`/renderer.html?id=${graphicId}`}
          loading="lazy"
          title={graphicTitle}
        />
      </div>
        
      <div className={styles.cardContent}>
        <h2>{graphicTitle}</h2>
        <p>{graphicDescription}</p>
        <span className={styles.author}>
          {graphicAuthor}
        </span>
      </div>
    </Link>
  );
};

export default Card;