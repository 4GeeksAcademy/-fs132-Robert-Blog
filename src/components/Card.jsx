import { Link } from "react-router-dom"
import { FavoriteButton } from "./FavoriteButton"

export const Card = ({ item, type }) => {
    let data2 = "";
    let data3 = "";

    if (type === "character") {
        data2 = item.race;
        data3 = `⚡ Ki: ${item.ki}`;
    } else if (type === "planet") {
        data2 = item.isDestroyed ? "💥 Destruido" : "🌍 Intacto";
    } else if (type === "transformation") {
        data2 = `⚡ Ki: ${item.ki}`;
    }

    return (
        <div className="col-md-4 mb-4">
            <div className="card h-100">
                <div className="card-img-wrapper">
                    <img
                        src={item.image}
                        className="card-img-top p-3"
                        style={{ height: "280px", objectFit: "contain" }}
                        alt={item.name}
                    />
                </div>
                <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start">
                        <h5 className="card-title fw-bold">{item.name}</h5>
                        <span className="badge bg-warning text-dark text-capitalize">{type}</span>
                    </div>
                    <p className="card-text mb-1 text-muted">{data2}</p>
                    <p className="card-text text-muted">{data3}</p>
                    <div className="d-flex justify-content-between align-items-center mt-auto">
                        <Link to={`/${type}/${item.id}`} className="btn btn-warning fw-bold btn-sm">
                            Learn more! →
                        </Link>
                        <FavoriteButton item={item} type={type} />
                    </div>
                </div>
            </div>
        </div>
    );
};