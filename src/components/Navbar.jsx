import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { SearchBar } from "./SearchBar";

export const Navbar = () => {
	const { store, dispatch } = useGlobalReducer();

	return (
		<nav className="navbar navbar-dark bg-dark border-bottom border-warning border-3 py-3">
			<div className="container">
				<Link to="/" className="text-decoration-none">
					<span className="navbar-brand mb-0 h1 text-warning fw-bold">
						🐉 Dragon Ball Blog
					</span>
				</Link>
				<div className="d-flex align-items-center">
					<SearchBar />
					<Link to="/characters">
						<button className="btn btn-outline-warning">Characters</button>
					</Link>
					<Link to="/planets">
						<button className="btn btn-outline-warning ms-2">Planets</button>
					</Link>
					<Link to="/transformations">
						<button className="btn btn-outline-warning ms-2">Transformations</button>
					</Link>

					<div className="dropdown d-inline-block ms-3">
						<button className="btn btn-warning fw-bold dropdown-toggle" data-bs-toggle="dropdown">
							⭐ Favorites <span className="badge bg-dark">{store.favorites.length}</span>
						</button>
						<ul className="dropdown-menu dropdown-menu-end">
							{store.favorites.length === 0 && (
								<li className="dropdown-item text-muted">Empty</li>
							)}
							{store.favorites.map((fav) => (
								<li
									key={`${fav.type}-${fav.id}`}
									className="dropdown-item d-flex justify-content-between align-items-center"
								>
									<Link
										to={`/${fav.type}/${fav.id}`}
										className="text-decoration-none text-dark"
									>
										{fav.name}
									</Link>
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