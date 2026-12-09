import Collection from "./Collection";

const CollectionList = ({ collections = [] }) => {
    return (
        <>
            {Array.isArray(collections) && collections.map((collection) => (
                <Collection
                    key={collection.id}
                    id={collection.id}
                    name={collection.name}
                    numPoems={collection.numPoems}
                    numSentTo={collection.numSentTo}
                />
            ))}
        </>
    );
};

export default CollectionList;
