
const loadCharacters = async (dispatch) => {
    const resp = await fetch("https://rickandmortyapi.com/api/character")
    const data = await resp.json()
    dispatch({
        type:"loadCharacters",
        payload: data.results
    })
}
const loadLocations = async (dispatch) => {
    const resp = await fetch("https://rickandmortyapi.com/api/location")
    const data = await resp.json()
    dispatch({
        type:"loadLocations",
        payload: data.results
    })
}
const loadEpisodes = async (dispatch) => {
    const resp = await fetch("https://rickandmortyapi.com/api/episode")
    const data = await resp.json()
    dispatch({
        type:"loadEpisodes",
        payload: data.results
    })
}


export const loadData = async (dispatch) =>{
    loadCharacters(dispatch)
    loadLocations(dispatch)
    loadEpisodes(dispatch)
} 

