import React, { useEffect, useState } from "react";
import UpTextForm from "../../components/upTextForm";
import FormComponent from "../../components/FormComponent";
import { buttonsFormUp, signUpInputs } from "./singUpProperty";
import Requests from "../../tools/request";
import { actionTypes } from "../../context/reducer";
import { useAuthDispatch } from "../../context";

const RequseFunc = new Requests("auth");

const SingnupPage = ({ setIslogin, setUser }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [phonenumber, setPhoneNumber] = useState("");
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");
  const [token, setToken] = useState(null);

  const dispatch = useAuthDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();
    dispatch({ type: actionTypes.LOGIN_REQUEST });
    
    try {
      const { token } = await RequseFunc.SingUPRequest({
      username,
      password,
      ferstName:firstname,
      lastName:lastname,
      phoneNumber:phonenumber,
      gender,
      email,
      rol:"user"
    });
    setToken(token)
    localStorage.setItem("token", token);
      
    } catch (error) {
      console.log("something wrong")
    }
  };

   useEffect(() => {
      if (token) {
  
        RequseFunc.fetchCurrentUserInfo({ token: token }).then(({ username, password, ferstName, lastName, gender, rol,
          email, phoneNumber
        }) => {
  
          setUser({
            username,
            password,
            ferstName,
            lastName,
            gender,
            email,
            phoneNumber,
            rol
          })
        })
      }
  
    }, [token])

  
  //   const { loading } = useAuthState();
  const setFunctions = [
    setUsername,
    setPassword,
    setFirstname,
    setLastname,
    setEmail,
    setPhoneNumber,
  ];

  const modifiedInputs = signUpInputs.map((input, index) => ({
    ...input,
    onChange: setFunctions[index],
  }));

  buttonsFormUp[1].setSingin = () => setIslogin(true);
  buttonsFormUp[0].setSingin = handleLogin;

  
  return (
    <div className="container">
      <div className="image-section"></div>
      <div className="form-section">
        <div className="content-box">
          <UpTextForm
            text={"Please Full this form to SingUp"}
            formKind={"Sign Up"}
          />
          <FormComponent
            buttonsProperty={buttonsFormUp}
            inputProperty={modifiedInputs}
            componentType={"checkbox"}
            setGender={setGender}
          />
        </div>
      </div>
    </div>
  );
};

export default SingnupPage;
