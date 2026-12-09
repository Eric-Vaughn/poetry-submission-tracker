const Collection = ({ id, name, numPoems, numSentTo }) => {
    return (
        <div className="collection-block">
            <ul className="collection-text">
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
        </div>
    );
};

export default Collection;
