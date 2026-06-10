import { Link } from "react-router-dom";

export const Home = () => {
    return (
        <div className="text-center mt-5">
            <h1 className="display-3 fw-bold">
                Dragon Ball <span className="text-warning">Blog</span> 
            </h1>
            <p className="lead text-muted mb-5">
                Explora los personajes, planetas y transformaciones del universo Dragon Ball.
            </p>

            <div className="row justify-content-center g-4">
                <div className="col-md-3">
                    <Link to="/characters" className="text-decoration-none">
                        <div className="card home-card p-4">
                            <div style={{ fontSize: "3rem" }}></div>
                            <h4 className="mt-2 text-dark">Characters</h4>
                            <p className="text-muted small">Goku, Vegeta, Freezer y más</p>
                        </div>
                    </Link>
                </div>
                <div className="col-md-3">
                    <Link to="/planets" className="text-decoration-none">
                        <div className="card home-card p-4">
                            <div style={{ fontSize: "3rem" }}></div>
                            <h4 className="mt-2 text-dark">Planets</h4>
                            <p className="text-muted small">Namek, Tierra, Vegeta...</p>
                        </div>
                    </Link>
                </div>
                <div className="col-md-3">
                    <Link to="/transformations" className="text-decoration-none">
                        <div className="card home-card p-4">
                            <div style={{ fontSize: "3rem" }}></div>
                            <h4 className="mt-2 text-dark">Transformations</h4>
                            <p className="text-muted small">Super Saiyan y más allá</p>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
};