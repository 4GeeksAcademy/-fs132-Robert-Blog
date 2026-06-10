import { Card } from "../components/Card";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Planets = () => {
    const { store: { planets } } = useGlobalReducer();

    return (
        <div className="row">
            {planets.map((planet) => (
                <Card key={planet.id} item={planet} type="planet" />
            ))}
        </div>
    );
};