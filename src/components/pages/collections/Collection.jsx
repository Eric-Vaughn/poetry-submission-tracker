import { Link } from "react-router";

const Collection = ({ id, name, numPoems, numSentTo }) => {
    return (
            <Link
                to={`/collections/details/${id}`}
                className="collection-details-link"
            >
                <ul className="collection-block">
                    <li className="collection-name">{name}</li>

                    <li className="collection-data">{numPoems} poems</li>

                    {Number(numSentTo) !== 0 ? (
                        <li className="collection-data">
                            Sent to {numSentTo} journals
                        </li>
                    ) : (
                        <li className="collection-data">Not sent yet</li>
                    )}
                </ul>
        </Link>
    );
};

export default Collection;
