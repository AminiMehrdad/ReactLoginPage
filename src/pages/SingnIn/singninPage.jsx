import React, { useEffect, useLayoutEffect, useState } from "react";
import UpTextForm from "../../components/upTextForm";
import FormComponent from "../../components/FormComponent";
import { buttonsFormIn, otherBtn, signInInputs } from "./singinProperty";
import Button from "../../components/button";
import { useAuthDispatch } from "../../context";
import { actionTypes } from "../../context/reducer";
import Requests from "../../tools/request";


  

const SingninPage = ({ setIsLogin, setUser }) => {
  const RequseFunc = new Requests("auth");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(null);
  const dispatch = useAuthDispatch();
  const handleLogin = async (e) => {
    e.preventDefault();
    dispatch({ type: actionTypes.LOGIN_REQUEST });
    try {
      const { token } = await RequseFunc.SinginRequest({
        username,
        password,
      });
      setToken(token)
      localStorage.setItem('token', token);

    } catch (error) {
      console.log("user Name or Pass word is wrong");

    }

  };

  useLayoutEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      dispatch({ type: actionTypes.LOGIN_REQUEST });
      setToken(token);
    }
  }, [dispatch]);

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

  }, [token, dispatch])



  signInInputs[0].onChange = setUsername;
  signInInputs[1].onChange = setPassword;

  buttonsFormIn[1].setSingin = () => setIsLogin(false);
  buttonsFormIn[0].setSingin = handleLogin;


  return (
    <div className="container">
      <div className="image-section"></div>
      <div className="form-section">
        <div className="content-box">
          <UpTextForm
            text={"Please Input UserName and Password to SingIn"}
            formKind={"Sign In"}
          />
          <FormComponent
            buttonsProperty={buttonsFormIn}
            inputProperty={signInInputs}
            componentType={"selection"}
          />
          <div className="divider">― or ―</div>
          {otherBtn.map((data) => (
            <Button
              key={data.text}
              type="button"
              className={data.className}
              text={`Login with ${data.text}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SingninPage;
