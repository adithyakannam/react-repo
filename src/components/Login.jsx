import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constants";
export const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLoginForm, setIsLoginForm] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSignup = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/signup",
        { firstName, lastName, emailId, password },
        { withCredentials: true },
      );
      dispatch(addUser(res.data.data));
      navigate("/profile");
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        { withCredentials: true },
      );
      dispatch(addUser(res.data.data));
      navigate("/");
    } catch (err) {
      // console.error(err);
      if (err.status === 404) {
        console.log({ err });
        console.log(err.response.data.message);
        setError(err.response.data.message);
      }
    }
  };

  return (
    <>
      <div className="flex justify-center my-10">
        <div className="card bg-base-200 w-96 shadow-sm">
          <div className="card-body w-full">
            <h2 className="card-title justify-center">
              {isLoginForm ? "Login" : "signUp"}
            </h2>
            {!isLoginForm && (
              <>
                {" "}
                <div>
                  <fieldset className="fieldset">
                    <legend className="fieldset-legend">First Name</legend>
                    <input
                      type="text"
                      className="input"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </fieldset>
                </div>
                <div>
                  <fieldset className="fieldset">
                    <legend className="fieldset-legend">Last Name</legend>
                    <input
                      type="text"
                      className="input"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </fieldset>
                </div>
              </>
            )}
            <div>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Email Id</legend>
                <input
                  type="text"
                  className="input"
                  value={emailId}
                  onChange={(e) => setEmailId(e.target.value)}
                />
              </fieldset>
            </div>
            <div>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Password</legend>
                <input
                  type="text"
                  className="input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </fieldset>
            </div>
            <span className="text-red-500  ">{error}</span>
            <div className="card-actions justify-center">
              <button
                className="btn btn-primary"
                onClick={isLoginForm ? handleLogin : handleSignup}
              >
                {isLoginForm ? "Login" : "Signup"}
              </button>
            </div>
            <p
              className="m-auto cursor-pointer"
              onClick={() => setIsLoginForm((prev) => !prev)}
            >
              {isLoginForm
                ? "New User? SignUP here"
                : "Exiting User, Login here"}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
