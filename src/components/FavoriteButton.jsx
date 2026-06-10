import useGlobalReducer from "../hooks/useGlobalReducer";

export const FavoriteButton = ({ item }) => {
    const { store, dispatch } = useGlobalReducer();

    const isFav = store.favorites.some((fav) => fav.id === item.id);

    const toggle = () => {
        dispatch({
            type: isFav ? "remove_favorite" : "add_favorite",
            payload: item,
        });
    };

    return (
        <button onClick={toggle} className="btn">
            {isFav ? "❤️" : "🤍"}
        </button>
    );
};