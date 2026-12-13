import { useRef, useState } from "react";
import FormItem from "../../forms/FormItem";
import Input from "../../forms/input/Input";
import InputErrorMessage from "../../forms/input/InputErrorMessage";
import Button from "../../forms/input/Button";

const CollectionForm = ({
    incomingCollection = null,
    handleSubmitLogic,
    handleCloseForm,
    classes,
}) => {
    const defaultData = {
        id: null,
        name: "",
        numPoems: 0,
        numSentTo: 0,
        poems: [],
    };

    const errorMessages = {
        collectionNameRequired: "Collection must have a name.",
        collectionNumSentToNonnegative:
            "The number of sent-to journals can't be negative.",
    };

    const initialData = incomingCollection ? incomingCollection : defaultData;
    let currPoemList = initialData.poems;

    const [data, setData] = useState({ ...initialData });
    const [hasErrors, setHasErrors] = useState(false);
    const [poemTitleToAdd, setPoemTitleToAdd] = useState("");

    const inputRef = useRef(null);

    const isValid = (payload) => {
        return payload.name.trim() !== "" && Number.isFinite(payload.numSentTo);
    };

    const handleSubmit = (domEvent) => {
        domEvent.preventDefault();

        const payload = {
            ...data,
            numPoems: Number(data.poems.length),
            numSentTo: Number(data.numSentTo),
        };

        isValid(payload) ? handleSubmitLogic(payload) : setHasErrors(true);
    };

    const handleCancelForm = () => {
        if (incomingCollection) setData(incomingCollection);
        handleCloseForm();
    };

    const handleFormDataChange = (domEvent) => {
        const { id, value } = domEvent.target;

        // Handle the poem list seperately
        if (id === "poems") {
            setPoemTitleToAdd(value);
            return;
        }

        setData((prevData) => ({
            ...prevData,
            [id]: value,
        }));
    };

    const updatePoemTitles = (domEvent) => {
        domEvent.preventDefault();
        if (!poemTitleToAdd.trim()) return;

        setData((prevData) => ({
            ...prevData,
            poems: [...prevData.poems, poemTitleToAdd],
        }));

        setPoemTitleToAdd("");
    };

    const handleRemovePoemTitle = (index) => {
        setData((prevData) => ({
            ...prevData,
            poems: prevData.poems.filter((_, currIndex) => currIndex !== index),
        }));
    };

    return (
        <form className={classes} onSubmit={handleSubmit}>
            <FormItem classes="form-item collection-form-name">
                <Input
                    id="name"
                    text="Collection Name"
                    value={data.name}
                    ref={inputRef}
                    required={true}
                    handleChange={handleFormDataChange}
                />
                <InputErrorMessage
                    hasError={hasErrors && data.name === ""}
                    message={errorMessages["collectionNameRequired"]}
                />
            </FormItem>

            <FormItem classes="form-item collection-form-num-sent-to">
                <Input
                    id="numSentTo"
                    text="Number of times this Collection has been sent"
                    value={data.numSentTo}
                    handleChange={handleFormDataChange}
                />
                <InputErrorMessage
                    hasError={hasErrors && !(data.numSentTo >= 0)}
                    message={errorMessages["collectionNumSentToNonnegative"]}
                />
            </FormItem>

            <FormItem classes="form-item collection-form-poems">
                <div className="collection-add-poem-field-and-button">
                    <div>
                        <Input
                            id="poems"
                            text="Poem titles to add"
                            value={poemTitleToAdd}
                            handleChange={handleFormDataChange}
                        />
                    </div>
                    <Button
                        id="add-poem-to-collection"
                        type="button"
                        text="Add"
                        classes="form-button form-submit-button add-poem-to-collection-button"
                        handleClick={updatePoemTitles}
                    />
                </div>
                {data.poems ? (
                    <ul>
                        {data.poems.map((poem, index) => (
                            <div
                                key={`poem-${data.poems.at(index)}-${index}`}
                                className="poem-title-list-item"
                            >
                                <li>{poem}</li>
                                <Button
                                    id={`remove-poem-${data.poems.at(index)}-${index}-from-collection`}
                                    type="button"
                                    text="remove"
                                    classes="form-button form-cancel-button remove-poem-title-from-collection-button"
                                    handleClick={() =>
                                        handleRemovePoemTitle(index)
                                    }
                                />
                            </div>
                        ))}
                    </ul>
                ) : (
                    <></>
                )}
            </FormItem>

            <div className="form-cancel-submit-button-container">
                <Button
                    id="collection-form-cancel"
                    type="button"
                    text="Cancel"
                    classes="form-button form-cancel-button collection-form-cancel-button"
                    handleClick={handleCancelForm}
                />
                <Button
                    id="collection-form-submit"
                    type="submit"
                    text="Submit"
                    classes="form-button form-submit-button collection-form-submit-button"
                />
            </div>
        </form>
    );
};

export default CollectionForm;
