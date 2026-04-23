export const initialStore = () => {
  return {
    characters: [],
    episodes: [],
    locations: [],
    favorites: [],
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "loadCharacters":
      return {
        ...store, characters: action.payload
      }
    case "loadLocations":
      return {
        ...store, locations: action.payload
      }
    case "loadEpisodes":
      return {
        ...store, episodes: action.payload
      }
    default:
      throw Error('Unknown action.');
  }
}
