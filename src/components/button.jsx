import React from 'react';

const Button = ({setSingin,type, className, text}) => {
    return (
        <>
        <button type={type} className={"btn "+ className} onClick={setSingin}> {text}</button> 
        </>
    );
}

export default Button;
