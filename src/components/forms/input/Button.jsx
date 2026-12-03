const Button = ( { id, type, text, classes, handleClick} ) => {
    return (
        <button ud={`${id}-button`} type={type} onClick={handleClick} className={classes}>
            {text}
        </button>
    );
};

export default Button;
