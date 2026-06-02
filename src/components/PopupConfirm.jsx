import { useNavigate } from "react-router-dom";

function PopupConfirm({ title, buttonText, redirectTo }) {
  const navigate = useNavigate();
  function handleOk() {
    navigate(redirectTo);
  }
  return (
    <div className="popup">
      <div className="popup__content">
        <h2>{title}</h2>
        <button onClick={handleOk}>{buttonText}</button>
      </div>
    </div>
  );
}

export default PopupConfirm;
