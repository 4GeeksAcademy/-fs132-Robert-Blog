import useGlobalReducer from "../hooks/useGlobalReducer";

export const FavoriteButton = ({ item, type }) => {
    const { store, dispatch } = useGlobalReducer();

    const isFav = store.favorites.some(
        (fav) => fav.id === item.id && fav.type === type
    );

    const toggle = () => {
        dispatch({
            type: isFav ? "remove_favorite" : "add_favorite",
            payload: { ...item, type },   // guardamos el item CON su tipo
        });
    };

    return (
        <button onClick={toggle} className="btn">
            {isFav ? "❤️" : "🤍"}
        </button>
    );
};