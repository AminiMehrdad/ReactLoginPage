export const buttonsFormUp = [
    { type: "button", className: "login", text: "Sign Up", },// setSingin:},
    { type: "button", className: "twitter", text: "Sign In", } //setSingin:}
];

export const signUpInputs = [
    { type: "text", id: "username", kindclass: "input-top", onChange: setUsername },
    { type: "password", id: "password", kindclass: "input", onChange: setPassword },
    { type: "text", id: "firstname", kindclass: "input", onChange: setFirstname },
    { type: "text", id: "lastname", kindclass: "input", onChange: setLastname },
    { type: "email", id: "email", kindclass: "input", onChange: setEmail },
    { type: "tel", id: "phone", kindclass: "input-bottom", onChange: setPhoneNumber }
];