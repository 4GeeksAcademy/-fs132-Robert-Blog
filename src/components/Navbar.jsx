import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {
	const { store, dispatch } = useGlobalReducer();

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">Dragon Ball Blog</span>
				</Link>
				<div className="ml-auto">
					<Link to="/characters">
						<button className="btn btn-primary">Characters</button>
					</Link>
					<Link to="/planets">
						<button className="btn btn-primary ms-2">Planets</button>
					</Link>
					<Link to="/transformations">
						<button className="btn btn-primary ms-2">Transformations</button>
					</Link>

					<div className="dropdown d-inline-block ms-2">
						<button className="btn btn-warning dropdown-toggle" data-bs-toggle="dropdown">
							Favorites <span className="badge bg-secondary">{store.favorites.length}</span>
						</button>
						<ul className="dropdown-menu dropdown-menu-end">
							{store.favorites.length === 0 && (
								<li className="dropdown-item text-muted">Empty</li>
							)}
							{store.favorites.map((fav) => (
								<li key={fav.id} className="dropdown-item d-flex justify-content-between align-items-center">
									{fav.name}
									<button
										className="btn btn-sm"
										onClick={() => dispatch({ type: "remove_favorite", payload: fav })}
									>🗑️</button>
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</nav>
	);
};