
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container">
        <div className="main-div">
            <h1 className="main-title">PELICUL-APP</h1>
            <div className="main-nav">
                <Link className="nav-item white-text" to="/">Inicio</Link>
                <Link className="nav-item white-text" to="/peliculas">Peliculas</Link>
                <Link className="nav-item white-text" to="/about">About</Link>
            </div>
        </div>
    </div>
  );
}

export default Home;