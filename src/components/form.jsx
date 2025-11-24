// import React, { useEffect, useLayoutEffect, useState } from 'react';
// import InputForm from './inputForm';
// import createElementByType from './createOption';
// import Button from './button';
// import axios from "axios";
// import { actionTypes } from '../context/reducer';
// import { useAuthDispatch } from '../context';
// import Requests from '../tools/request';

// const AuthRequest = new Requests("auth");



// // // ✅ Login API
// // const signin = async (username, password) => {
// //   const response = await axios.post("http://localhost:5000/auth/login", {
// //     username,
// //     password
// //   })
// //   console.log(response);
// //   return response
// // };


// // // ✅ Signup API (ترتیب پارامترها تصحیح شد)
// // const signup = async (
// //   username,
// //   password,
// //   firstname,
// //   lastname,
// //   gender,
// //   phonenumber,
// //   email
// // ) => {
// //   return axios.post("http://localhost:5000/auth/signup", {
// //     username,
// //     password,
// //     firstname,
// //     lastname,
// //     gender,
// //     phonenumber,
// //     email
// //   }).then(response => response.data);
// // };

// // // ✅ Fetch user info with Bearer token
// // const fetchCurrentUserInfo = async (token) => {
// //   return axios.get('http://localhost:5000/auth/profile', {
// //     headers: {
// //       Authorization: `Bearer ${token}`
// //     }
// //   }).then(response => response.data);
// // };

// const buttons = [
//   { className: "facebook", text: "Facebook" },
//   { className: "twitter", text: "Twitter" },
//   { className: "google", text: "Google" }
// ];



// const Form = async ({ setSingin, singin }) => {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [firstname, setFirstname] = useState('');
//   const [lastname, setLastname] = useState('');
//   const [phonenumber, setPhoneNumber] = useState('');
//   const [gender, setGender] = useState('');
//   const [email, setEmail] = useState('');
//   const [token, setToken] = useState(null);
//   //   const { loading } = useAuthState();

//   const signupInputs = [
//     { type: "text", id: "username", kindclass: "input-top", onChange: setUsername },
//     { type: "password", id: "password", kindclass: "input", onChange: setPassword },
//     { type: "text", id: "firstname", kindclass: "input", onChange: setFirstname },
//     { type: "text", id: "lastname", kindclass: "input", onChange: setLastname },
//     { type: "email", id: "email", kindclass: "input", onChange: setEmail },
//     { type: "tel", id: "phone", kindclass: "input-bottom", onChange: setPhoneNumber },
//   ];

//   const dispatch = useAuthDispatch();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     dispatch({ type: actionTypes.LOGIN_REQUEST });
//     console.log(e);


//     if (singin) {
//       const { success, data } = await AuthRequest.SinginRequest("auth");
//     } 
//     if (success) setToken(data.token)
//     signin(username, password)
//       .then(({ success, data }) => {
//         if (success) setToken(data.token);
//       });
//    else {
//     signup(
//       username,
//       password,
//       firstname,
//       lastname,
//       gender,
//       phonenumber,
//       email
//     )
//       .then(({ success, data }) => {
//         if (success) setToken(data.token);
//       });
// }
//   };

// useLayoutEffect(() => {
//   const token = localStorage.getItem('token');
//   if (token) {
//     dispatch({ type: actionTypes.LOGIN_REQUEST });
//     setToken(token);
//   }
// }, [dispatch]);

// useEffect(() => {
//   if (token) {
//     fetchCurrentUserInfo(token)
//       .then(({ success, data }) => {
//         if (success) {
//           localStorage.setItem('token', token);
//           dispatch({
//             type: actionTypes.LOGIN_SUCCESS,
//             payload: {
//               username: data.username,
//               firstname: data.firstname,
//               lastname: data.lastname,
//               gender: data.gender,
//               phonenumber: data.phonenumber,
//               email: data.email,
//               token
//             }
//           });
//         }
//       });
//   }
// }, [token, dispatch]);

// return (
//   singin ? (
//     <form className="login-form" autoComplete="off">
//       <InputForm type="text" id="username" kindclass="input-top" onChange={setUsername} />
//       <InputForm type="password" id="password" kindclass="input-bottom" onChange={setPassword} />
//       <createElementByType componentType={"checkbox"}/>
//       <Button type="button" className="login" text="Log In" setSingin={handleLogin} />
//       <Button setSingin={setSingin} type="button" className="twitter" text="Sign Up" />
//       <div className="divider">― or ―</div>
//       {buttons.map(btn => (
//         <Button
//           key={btn.text}
//           type="button"
//           className={btn.className}
//           text={`Login with ${btn.text}`}
//         />
//       ))}
//     </form>
//   ) : (
//     <form className="login-form" autoComplete="off" onSubmit={handleLogin}>
//       {signupInputs.map(data => (
//         <InputForm
//           type={data.type}
//           id={data.id}
//           kindclass={data.kindclass}
//           key={data.id}
//           onChange={data.onChange}

//         />
//       ))}

//       <createElementByType componentType={"selection"}/>

//       <Button type="button" className="login" text="Create Account" />
//       <Button setSingin={setSingin} type="button" className="twitter" text="Sign In" />
//     </form>
//   )
// );
// };

// export default Form;
