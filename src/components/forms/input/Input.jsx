const Input = ({
    id,
    text,
    type,
    value,
    ref,
    required,
    handleChange,
    min,
}) => {
    return (
        <>
            <label htmlFor={id}>
                {text}
                {required && "*"}
            </label>
            <input
                id={id}
                type={type || "text"}
                value={value}
                ref={ref}
                onChange={handleChange}
                min={min}
            />
        </>
    );
};

export default Input;
