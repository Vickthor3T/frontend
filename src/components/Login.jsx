import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";
import PopupConfirm from "./PopupConfirm";
import Main from "./Main";

import Footer from "./Footer";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPopup, setShowPopup] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const response = await api.login(formData);
      setShowPopup(true);
      localStorage.setItem("token", response.token);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="login">
      <form
        className="form-login"
        onSubmit={(e) => {
          handleSubmit(e);
        }}
      >
        <div className="form-login__form-group">
          <label htmlFor="email">E-mail</label>
          <input
            type="text"
            name="email"
            id="email"
            placeholder="Escribe tu correo electronico"
            onChange={(e) => {
              handleChange(e);
            }}
          />
        </div>
        <div className="formGroup">
          <label htmlFor="email">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Escribe tu password"
            onChange={(e) => {
              handleChange(e);
            }}
          />
        </div>

        <button className="form-login__button" type="submit">
          LOGIN
        </button>
      </form>

      <Link to="/signup">¿No tienes una cuenta, click para crear una? </Link>
      {showPopup && (
        <PopupConfirm
          title={"LOGIN CORRECTO"}
          buttonText={"ENTRAR AL SISTEMA"}
          redirectTo="/main
          "
        />
      )}
    </div>
  );
}

export default Login;
