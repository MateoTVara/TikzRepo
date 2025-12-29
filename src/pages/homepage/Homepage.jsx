// React
import { useState, useEffect } from 'react';

// Components
import Card from '../../components/Card/Card';

// Data & Utils
import graphics from '../../assets/data/data';
import { getLatestGraphics, getRandomGraphics } from '../../utils/graphicsUtils';

// Styles
import styles from './Homepage.module.css';



const Homepage = () => {
  const [selectedGraphics, setSelectedGraphics] = useState([]);

  useEffect(() => {
    // Load latest graphics on initial render
    setSelectedGraphics(getLatestGraphics(graphics));
  }, []);

  const handleRandomClick = (e) => {
    e.preventDefault();
    setSelectedGraphics(getRandomGraphics(graphics));
  };

  return (
    <main className={styles.main}>

      <div className={styles.banner}>
        <h1>A library of editable TikZ graphics.</h1>
        <section className={styles.explorer}>
          <button onClick={handleRandomClick}>Random</button>
          {/* <a href="#">Categories</a> */}
        </section>
      </div>

      <div className={styles.cards} id="Cards">
        <h3>Click to open on the editor</h3>
        <section className={styles.cardsContainer}>
          {selectedGraphics.map((graphic) => (
            <Card
              key={graphic.id}
              graphicId={graphic.id}
              graphicTitle={graphic.title}
              graphicDescription={graphic.description}
              graphicAuthor={graphic.author}
            />
          ))}
        </section>
      </div>

    </main>
  );
};

export default Homepage;