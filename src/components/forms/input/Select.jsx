const Select = ({
    id,
    name,
    text,
    value,
    required = false,
    placeholder,
    handleChange,
    optionList = [],
    ref,
}) => {
    return (
        <>
            <label htmlFor={id}>
                {text}
                {required && "*"}
            </label>
            <select
                id={id}
                name={name || id}
                value={value}
                ref={ref}
                required={required}
                onChange={handleChange}
            >
                {placeholder && (
                    <option value="" disabled>
                        {placeholder}
                    </option>
                )}

                {optionList.map((option) => (
                    <option
                        key={option.value}
                        value={option.value}
                        className={`journal-form-status-${option.value}`}
                    >
                        {option.text}
                    </option>
                ))}
            </select>
        </>
    );
};

export default Select;
