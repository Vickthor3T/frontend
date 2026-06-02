import { useState } from "react";
import api from "../utils/api";
import PopupConfirm from "../components/PopupConfirm";

function SignUp() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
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

    if (formData.password !== formData.confirmPassword) {
      setError("LAS CONTRASEÑAS NO COINCIDEN");
      return;
    }

    setError(null);

    try {
      const response = await api.createUser(formData);
      console.log("Usuario Creado", response);
      setShowPopup(true);
    } catch (error) {
      console(error);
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

        <div className="formGroup">
          <label htmlFor="email">Repite tu Password</label>
          <input
            type="password"
            name="confirmPassword"
            id="confirmPassword"
            placeholder="Escribe tu password"
            onChange={(e) => {
              handleChange(e);
            }}
          />
        </div>

        {error && <p>{error}</p>}
        <button className="form-login__button" type="submit">
          SIGN UP
        </button>
      </form>
      {showPopup && (
        <PopupConfirm
          title={"USUARIO CREADO EXITOSAMENTE!"}
          buttonText={"REGRESAR A INICIO"}
          redirectTo="/"
        />
      )}
    </div>
  );
}

export default SignUp;
