import { useParams } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer"
import { FavoriteButton } from "../components/FavoriteButton"

export const Details = ({ type }) => {
    const { id } = useParams()
    const { store } = useGlobalReducer()

    const listMap = {
        character: store.characters,
        planet: store.planets,
        transformation: store.transformations,
    }

    const item = listMap[type].find((el) => el.id === Number(id))

    if (!item) return <p>Cargando...</p>

    return (
        <div className="row mt-4">
            <div className="col-md-4 text-center">
                <img
                    src={item.image}
                    className="img-fluid"
                    style={{ maxHeight: "400px", objectFit: "contain" }}
                    alt={item.name}
                />
            </div>
            <div className="col">
                <div className="d-flex align-items-center gap-3">
                    <h1>{item.name}</h1>
                    <FavoriteButton item={item} type={type} />
                </div>
                <hr />

                {type === "character" && (
                    <>
                        <p><strong>Race:</strong> {item.race}</p>
                        <p><strong>Gender:</strong> {item.gender}</p>
                        <p><strong>Ki:</strong> {item.ki}</p>
                        <p><strong>Max Ki:</strong> {item.maxKi}</p>
                        <p><strong>Affiliation:</strong> {item.affiliation}</p>
                        <p>{item.description}</p>
                    </>
                )}

                {type === "planet" && (
                    <>
                        <p><strong>Estado:</strong> {item.isDestroyed ? "💥 Destruido" : "🌍 Intacto"}</p>
                        <p>{item.description}</p>
                    </>
                )}

                {type === "transformation" && (
                    <>
                        <p><strong>Ki:</strong> {item.ki}</p>
                    </>
                )}
            </div>
        </div>
    )
}