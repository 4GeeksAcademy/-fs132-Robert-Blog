import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const SearchBar = () => {
    const { store } = useGlobalReducer();
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    // Unimos las 3 listas, cada item con su type para construir la ruta
    const allItems = [
        ...store.characters.map((c) => ({ ...c, type: "character" })),
        ...store.planets.map((p) => ({ ...p, type: "planet" })),
        ...store.transformations.map((t) => ({ ...t, type: "transformation" })),
    ];

    const results = query.length > 0
        ? allItems.filter((item) =>
            item.name.toLowerCase().includes(query.toLowerCase())
          ).slice(0, 8)
        : [];

    const goTo = (item) => {
        setQuery("");                        // limpia y cierra el desplegable
        navigate(`/${item.type}/${item.id}`);
    };

    return (
        <div className="position-relative me-2" style={{ width: "250px" }}>
            <input
                type="text"
                className="form-control"
                placeholder="Buscar..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            {results.length > 0 && (
                <ul className="list-group position-absolute w-100 mt-1 shadow" style={{ zIndex: 1000 }}>
                    {results.map((item) => (
                        <li
                            key={`${item.type}-${item.id}`}
                            className="list-group-item list-group-item-action d-flex align-items-center gap-2"
                            style={{ cursor: "pointer" }}
                            onClick={() => goTo(item)}
                        >
                            <img src={item.image} alt={item.name} style={{ width: "30px", height: "30px", objectFit: "contain" }} />
                            <span>{item.name}</span>
                            <small className="text-muted ms-auto">{item.type}</small>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};