import { Card } from "../components/Card";
import useGlobalReducer from "../hooks/useGlobalReducer"

export const Characters = () =>{

const {store:{characters,favorites}} = useGlobalReducer();
console.log(characters)
    return(
        <div className="row">
           {characters.map((character)=>(
            Card
           )
        )} 
        </div>
    )
}