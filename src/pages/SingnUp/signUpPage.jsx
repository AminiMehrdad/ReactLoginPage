import React from 'react';
import UpTextForm from '../../components/upTextForm';
import FormComponent from '../../components/FormComponent';
import { buttonsFormUp, signUpInputs } from './singUpProperty';

const SingninPage = () => {
    const [username, setUsername] = useState('');
      const [password, setPassword] = useState('');
      const [firstname, setFirstname] = useState('');
      const [lastname, setLastname] = useState('');
      const [phonenumber, setPhoneNumber] = useState('');
      const [gender, setGender] = useState('');
      const [email, setEmail] = useState('');
      const [token, setToken] = useState(null);
      //   const { loading } = useAuthState();
      const setFunctions = [
        setUsername, setPassword, setFirstname,
        setLastname, setEmail, setPhoneNumber
      ];
      setFunctions.map((def, index) => {
        signUpInputs[index].onChange = def
      })

    return (
        <div className='container'>
            <div className="image-section"></div>
            <div className="form-section">
                <div className="content-box">
                    <UpTextForm text={"Please Full this form to SingUp"} formKind={"Sign Up"} />
                    <FormComponent buttonsProperty={buttonsFormUp} inputProperty={signUpInputs} componentType={"checkbox"} setGender={setGender}/>
                    
                </div>
            </div>

        </div>
    );
}

export default SingninPage;