import { Link } from "react-router-dom";

export const Home = () => {
    return (
        <div className="text-center mt-5">
            <h1 className="display-4">Dragon Ball Blog</h1>
            <p className="lead text-muted">
                Explora los personajes, planetas y transformaciones del universo Dragon Ball.
                ¡Guarda tus favoritos con el corazón! ❤️
            </p>
            <div className="d-flex justify-content-center gap-3 mt-4">
                <Link to="/characters" className="btn btn-primary btn-lg">
                    Characters
                </Link>
                <Link to="/planets" className="btn btn-success btn-lg">
                    Planets
                </Link>
                <Link to="/transformations" className="btn btn-warning btn-lg">
                    Transformations
                </Link>
            </div>
        </div>
    );
};