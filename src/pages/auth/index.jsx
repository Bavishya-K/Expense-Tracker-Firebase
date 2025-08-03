import { auth, provider } from "../../config/firebase-config";
import { signInWithPopup } from "firebase/auth";
import { useNavigate, Navigate } from "react-router-dom";
import { useGetUserInfo } from "../../hooks/useGetUserInfo";
import "./styles.css";
import SideImage from "../assets/Apps_for_finance_management-removebg-preview.png";

export const Auth = () => {
  const navigate = useNavigate();
  const { isAuth } = useGetUserInfo();

  const signInWithGoogle = async () => {
    const results = await signInWithPopup(auth, provider);
    const authInfo = {
      userID: results.user.uid,
      name: results.user.displayName,
      profilePhoto: results.user.photoURL,
      isAuth: true,
    };
    localStorage.setItem("auth", JSON.stringify(authInfo));
    navigate("/expense-tracker");
  };

  if (isAuth) {
    return <Navigate to="/expense-tracker" />;
  }

  return (
    <div class="container">
        <div class="left-panel">
            <h2>Wallet Whisper Allows You To Manage Expense !!</h2>
            {/* <h1>HELLO</h1> */}
            <div class="icon-container">
                <img src="https://images.pond5.com/branding-budget-color-line-icon-illustration-139512750_iconl_nowm.jpeg" alt="Icon"/>
            </div>
        </div>
        <div class="right-panel">
        <div className="image-container">
          <img src={SideImage} alt="Image" className="side-image" />
        </div>
     
       <button className="login-with-google-btn" onClick={signInWithGoogle}>
        {" "}
        Sign In 
      </button>
      </div>
    </div>
  );
};