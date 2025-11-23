import React from 'react';
import Form from './form';

const FormWrapper = ({singin, setSingin}) => {
    const singin_false = () => {
        setSingin(false)
    };

    const sigin_true = () => {
        setSingin(true)
    };

    return (
        <div className="form-section">
                <div className="content-box">
                    <p style={{ marginBottom: "10px", fontSize: "30px", color: "#222" }}>{
                    singin?
                    "Sign In"
                    :
                    "Sign Up"
                    }</p>
                    <p  style={{marginBottom: "8px"}}>{`Welcome! ${singin? "If you don't have an account, please create one.": "Please fill in your details to create an account."}`}</p>

                    
                        {singin ? <Form setSingin={singin_false} singin={singin}/> : <Form setSingin={sigin_true} singin={singin}/>}
                    
                </div>
            </div>
    );
}

export default FormWrapper;
