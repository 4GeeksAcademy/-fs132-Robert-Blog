const BASE = "https://dragonball-api.com/api";

const loadCharacters = async (dispatch) => {
    const resp = await fetch(`${BASE}/characters?limit=58`);
    const data = await resp.json();
    dispatch({ type: "loadCharacters", payload: data.items });
};

const loadPlanets = async (dispatch) => {
    const resp = await fetch(`${BASE}/planets?limit=20`);
    const data = await resp.json();
    dispatch({ type: "loadPlanets", payload: data.items });
};

const loadTransformations = async (dispatch) => {
    const resp = await fetch(`${BASE}/transformations`);
    const data = await resp.json();
    dispatch({ type: "loadTransformations", payload: data }); // ojo: array directo
};

export const loadData = (dispatch) => {
    loadCharacters(dispatch);
    loadPlanets(dispatch);
    loadTransformations(dispatch);
};