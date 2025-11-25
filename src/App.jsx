import { useState } from "react";
import Dashbord from "./pages/Dashbord/dashbord";
import SingnupPage from "./pages/SingnUp/signUpPage";
import SingninPage  from  "./pages/SingnIn/singninPage"

import "./style.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState(null);

  return (
    <>
      {user ? (
        <Dashbord user={user}/>
      ) : isLogin ? (
        <SingninPage setIsLogin={setIsLogin} setUser={setUser} />
      ) : (
        <SingnupPage setIsLogin={setIsLogin} setUser={setUser} />
      )}
    </>
  );
}

export default App;
