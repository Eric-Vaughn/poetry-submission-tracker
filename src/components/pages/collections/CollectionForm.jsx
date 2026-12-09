import { useRef, useState } from "react";
import FormItem from "../../forms/FormItem";
import Input from "../../forms/input/Input";
import InputErrorMessage from "../../forms/input/InputErrorMessage";

const CollectionForm = ({
    incomingCollection,
    handleSubmitLogic,
    handleCloseForm,
    classes,
}) => {
    // TODO: defualt data
    const defaultData = {};

    // TODO: error messages
    const errorMessages = {};

    const initialData = incomingCollection ? incomingCollection : defaultData;

    const [data, setData] = useState({ ...initialData });
    const [hasErrors, setHasErrors] = useState(false);

    const inputRef = useRef(null);

    // TODO: VALIDATION OF DATA

    const isVaild = (payload) => {};

    const handleSubmit = (domEvent) => {
        domEvent.preventDefault();

        const payload = {
            ...data,
            numPoems: Number(data.numPoems),
            numSentTo: Number(data.numSentTo),
        };

        isValid(payload) ? handleSubmitLogic(payload) : setHasErrors(true);
    };

    const handleCancelForm = () => {
        incomingCollection ? setData(incomingCollection) : handleCloseForm();

        handleCloseForm();
    };

    const handleFormDataChange = (domEvent) => {
        const { id, value } = domEvent.target;
        setData((prevData) => ({
            ...prevData,
            [id]: value,
        }));
    };

    return (
        <form className={classes} onSubmit={handleSubmit}>
            <FormItem classes="collection-form-name">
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
        </form>
    );
};

export default CollectionForm;
