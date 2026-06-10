import { Link } from "react-router-dom"
import { FavoriteButton } from "./FavoriteButton"

export const Card = ({ item, type }) => {
    let data2 = "";
    let data3 = "";

    if (type === "character") {
        data2 = item.race;
        data3 = `Ki: ${item.ki}`;
    } else if (type === "planet") {
        data2 = item.isDestroyed ? "💥 Destruido" : "🌍 Intacto";
    } else if (type === "transformation") {
        data2 = `Ki: ${item.ki}`;
    }

    return (
        <div className="col-md-4 mb-4">
            <div className="card h-100">
                <img src={item.image} className="card-img-top p-3" style={{height: "280px", objectFit: "contain"}} alt={item.name} />
                <div className="card-body">
                    <h5 className="card-title">{item.name}</h5>
                    <p className="card-text mb-1">{data2}</p>
                    <p className="card-text">{data3}</p>
                    <div className="d-flex justify-content-between">
                        <Link to={`/${type}/${item.id}`} className="btn btn-outline-primary">Learn more!</Link>
                        <FavoriteButton item={item} />
                    </div>
                </div>
            </div>
        </div>
    );
};