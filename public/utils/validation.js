const validateRequired = (fields) => {
    let isValid = true;

    fields.forEach((field) => {
        const input = document.getElementById(field.id);
        const error = document.getElementById(field.errorId);

        input.classList.remove("is-invalid");
        error.innerText = "";

        if (!input.value.trim()) {
            input.classList.add("is-invalid");
            error.innerText = field.message;
            isValid = false;
        }
    });
    return isValid;
};
