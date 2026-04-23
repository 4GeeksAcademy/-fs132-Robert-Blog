import { Link } from "react-router-dom";

export const Navbar = () => {

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">Home</span>
				</Link>
				<div className="ml-auto">
					<Link to="/characters">
						<button className="btn btn-primary">Characters</button>
					</Link>
					<Link to="/episodes">
						<button className="btn btn-primary">Episodes</button>
					</Link>
					<Link to="/locations">
						<button className="btn btn-primary">Locations</button>
					</Link>
					<Link to="/character/1">
						<button className="btn btn-primary">Details</button>
					</Link>
				</div>
			</div>
		</nav>
	);
};