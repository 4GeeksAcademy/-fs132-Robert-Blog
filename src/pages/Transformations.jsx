import { Card } from "../components/Card";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Transformations = () => {
    const { store: { transformations } } = useGlobalReducer();

    return (
        <div className="row">
            {transformations.map((transformation) => (
                <Card key={transformation.id} item={transformation} type="transformation" />
            ))}
        </div>
    );
};