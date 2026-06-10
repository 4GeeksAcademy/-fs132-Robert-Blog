export const initialStore = () => {
  return {
    characters: [],
    planets: [],
    transformations: [],
    favorites: [],
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "add_favorite":
      return {
        ...store,
        favorites: [...store.favorites, action.payload]
      }
    case "remove_favorite":
      return {
        ...store,
        favorites: store.favorites.filter((fav) => fav.id !== action.payload.id)
      }
    case "loadCharacters":
      return {
        ...store, characters: action.payload
      }
    case "loadPlanets":
      return {
        ...store, planets: action.payload
      }
    case "loadTransformations":
      return {
        ...store, transformations: action.payload
      }
    default:
      throw Error('Unknown action.');
  }
}