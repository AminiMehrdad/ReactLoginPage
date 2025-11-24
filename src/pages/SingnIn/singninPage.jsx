import React, { useState } from 'react';
import UpTextForm from '../../components/upTextForm';
import FormComponent from '../../components/FormComponent';
import { buttonsFormIn, otherBtn, signInInputs } from './singinProperty';
import Button from '../../components/button';

const SingninPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    signInInputs[0].onChange = setUsername;
    signInInputs[1].onChange = setPassword;


    return (
        <div className='container'>
            <div className="image-section"></div>
            <div className="form-section">
                <div className="content-box">
                    <UpTextForm text={"Please Input UserName and Password to SingIn"} formKind={"Sign In"} />
                    <FormComponent buttonsProperty={buttonsFormIn} inputProperty={signInInputs} componentType={"selection"} />
                    <div className="divider">― or ―</div>
                    {
                        otherBtn.map(data => (
                            <Button
                                key={data.text}
                                type="button"
                                className={data.className}
                                text={`Login with ${data.text}`}
                            />
                        ))
                    }

                </div>
            </div>

        </div>
    );
}

export default SingninPage;
