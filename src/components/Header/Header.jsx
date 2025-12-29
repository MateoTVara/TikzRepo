// React
import { Link } from 'react-router-dom';

// Styles
import styles from './Header.module.css';



const Header = () => {
	return (
		<header className={styles.header}>
			<div className={styles.headerContainer}>
				<Link to='/'>
					<span>TikzRepo</span>
				</Link>
				<nav className={styles.toggleNav}></nav>
			</div>
  </header>
	);
};

export default Header;