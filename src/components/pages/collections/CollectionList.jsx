import Collection from "./Collection";

const CollectionList = ({ collections = [] }) => {
    return (
        <div className="collection-list">
            {collections.map((collection) => (
                <Collection
                    key={collection.id}
                    id={collection.id}
                    name={collection.name}
                    numPoems={collection.numPoems}
                    numSentTo={collection.numSentTo}
                />
            ))}
        </div>
    );
};

export default CollectionList;
