import useGlobalReducer from "../hooks/useGlobalReducer";
export const FavoriteButton = ({ item }) => {
    const { store, dispach } = useGlobalReducer();
    const isFav = store.favorites.some((fav) => fav.id === item.id);
    const toggle = () => {
        dispach({
            type: isFav ? "remove_favorite" : "add_favorite",
            payload: item,
        });
    };
    return (
        <button onClick={toggle} className="text-lg">
            {isFav ? "❤️" : "🤍"}
        </button>
    );
};