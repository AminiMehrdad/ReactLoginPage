import React from 'react';

const UpTextForm = ({text, formKind}) => {
    return (
        <>
            <p style={{ marginBottom: "10px", fontSize: "30px", color: "#222" }}>{formKind}</p>
            <p style={{ marginBottom: "8px" }}>{text}</p>
        </>
    );
}

export default UpTextForm;
