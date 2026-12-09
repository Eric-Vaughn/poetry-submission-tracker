import { useState } from "react";
import { useParams } from "react-router";

const CollectionDetailsPage = ({ collectionList, setCollectionList }) => {
    const [openEditCollectionForm, setOpenEditCollectionForm] = useState(false);

    const { id } = useParams();

    const collection = collectionList.find(
        (collection) => String(collection.id) === id,
    );

    if (!collection) {
        return (
            // TODO: Create an error page if there is no collection found
            <p>ERROR: Collection does not exist.</p>
        );
    }

    return <main></main>;
};

export default CollectionDetailsPage;
