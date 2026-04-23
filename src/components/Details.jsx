import { useParams } from "react-router-dom"

export const Details = ({type}) => {
    const {id} = useParams()
    return (
        <p>detalles de {type} con el id {id}</p>
    )
} 