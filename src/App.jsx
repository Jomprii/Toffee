import { FaRegArrowAltCircleRight } from "react-icons/fa";
import Google from "./assets/google.png";
import Facebook from "./assets/facebook.png";
import "./App.css";

function LoginBtn() {
  return <button className="loginbtn">Login</button>;
}

function Googlesignin() {
  return <img src={Google} className="icons" />;
}

function Facebooksignin() {
  return <img src={Facebook} className="icons" />;
}

export default function App() {
  return (
    <>
      <div className="title-frame">
        <div className="registerbtn">
          <FaRegArrowAltCircleRight size={21} style={{ marginLeft: "6px" }} />
          <text style={{ marginLeft: "5px" }}>Create Account</text>
        </div>
        <text className="header" id="titles">
          WELCOME TO TOFFEE
        </text>
        <br />
        <text className="title" id="titles">
          A fresh start to a new beginning
        </text>
      </div>
      <div className="loginfrm">
        <h2>Sign in to Toffee</h2>
        <div className="emailinput" id="inputs">
          <label for="email">Email:</label>
          <input
            tpye="text"
            id="email"
            className="loginputs"
            placeholder="Enter email address"
          ></input>
        </div>
        <div className="passinput" id="inputs">
          <label for="password">Password:</label>
          <input
            type="password"
            id="password"
            className="loginputs"
            placeholder="Enter password"
          ></input>
        </div>
        <div className="forgotpassbtn">
          <text className="fp">Forgot Password?</text>
        </div>
        <LoginBtn />
        <div className="divider">
          <hr className="line" />
          <span className="or">OR</span>
          <hr className="line" />
        </div>
        <div className="otheroption">
          <div className="option1" id="options">
            <Googlesignin />
            <text>Continue with Google</text>
          </div>
          <div className="option2" id="options">
            <Facebooksignin />
            <text>Continue with Facebook</text>
          </div>
        </div>
      </div>
    </>
  );
}
