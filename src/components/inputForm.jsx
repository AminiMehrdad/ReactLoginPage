import React from 'react';

const InputForm = ({type, id, kindclass, onChange}) => {
    return (
        <div className="form-group">
            <input
                type={type}
                id= {id}
                placeholder=" "
                required
                className= {kindclass}
                onChange={(e) => onChange(e.target.value)}
            />
            <label htmlFor={id}>{(id.match(/[a-zA-Z0-9]+/g) || []).map(w => `${w.charAt(0).toUpperCase()}${w.slice(1)}`).join('')}</label>
        </div>

    );
}

export default InputForm;
