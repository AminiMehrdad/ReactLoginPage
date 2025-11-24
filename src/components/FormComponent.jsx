import React from 'react';
import InputForm from './inputForm';
import createElementByType from './createOption';
import Button from './button';

const FormComponent = ({buttonsProperty, inputProperty, componentType, setGender}) => {
    return (
        <form className='"login-form' autoComplete='off'>
            {
                inputProperty.map(data => (
                    <InputForm 
                        key={data.id}
                        type={data.type}
                        id = {data.id}
                        kindclass={data.kindclass}
                        onChange={data.onChange}
                    />
                ))
            }
            < createElementByType componentType={componentType} setGender={setGender}/>

            {
                buttonsProperty.map( data => (
                    <Button 
                        key = {data.id}
                        type = {data.type} 
                        id = {data.id}
                        className = {data.className}
                        text = {data.text}
                        setSingin = {data.setSingin}
                    />
                ))
            }
        </form>
    );
}

export default FormComponent;
