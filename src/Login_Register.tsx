import { useState, useEffect, useRef } from "react";
import ConnectWithoutContactIcon from "@mui/icons-material/ConnectWithoutContact";
import PersonIcon from "@mui/icons-material/Person";
import IconButton from "@mui/material/IconButton";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputAdornment from "@mui/material/InputAdornment";
import FormControl from "@mui/material/FormControl";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { useAuth } from "./useAuth";
export default function Login_Register() {
  const [showPassword, setShowPassword] = useState(false);

  const { handleLogin, handleRegister, loading, error } = useAuth();

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
  };
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleDivClick = () => {
    fileInputRef.current?.click();
  };

  const [isSignUp, setIsSignUp] = useState(false);
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });
  const [registerData, setRegisterData] = useState({
    username: "",
    email: "",
    password: "",
    name: "", // Added this because the API needs it!
    image: null as File | null,
  });

  return (
    <div className="min-h-screen py-10 relative flex flex-col items-center justify-center bg-gray-50">
      {/* LOGO */}
      {loading ? (
        <Box
          sx={{
            position: "sticky",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: "1000",
          }}
        >
          <CircularProgress />
        </Box>
      ) : null}
      <div className="flex flex-col items-center mb-6">
        <div className="bg-[#1976D2] rounded-full p-3">
          <ConnectWithoutContactIcon sx={{ fontSize: 80, color: "white" }} />
        </div>
        <span className="text-[#1976D2] font-bold text-3xl mt-2 ">
          Social App
        </span>
      </div>
      {/* CARD */}
      <div className="relative w-2/3 max-sm:w-[90%] h-[490px] max-sm:h-[550px] bg-white rounded-lg shadow-lg overflow-hidden">
        {/* BLUE SLIDING PANEL */}
        <div
          style={{ willChange: "transform" }}
          className={`absolute z-10 top-0 left-0 h-full w-1/3 max-sm:w-full max-sm:h-[20%] bg-[#1976D2] text-white flex items-center justify-center transition-transform duration-700 ease-in-out ${
            isSignUp
              ? "translate-x-[200%] max-sm:translate-y-[400%] max-sm:translate-x-0"
              : "translate-x-0 max-sm:translate-y-0"
          }`}
        >
          {!isSignUp ? (
            <div className="text-center px-6 max-sm:px-1">
              <h2 className="text-2xl font-bold mb-4 max-sm:text-sm max-sm:mb-1">
                Welcome Back!
              </h2>
              <p className="mb-6 max-sm:mb-1">
                To keep connected with us please login with your personal info
              </p>
              <span className="text-sm">Don&apos;t have an account?</span>
              <button
                onClick={() => setIsSignUp(true)}
                className="ml-2 font-bold underline"
              >
                Sign Up
              </button>
            </div>
          ) : (
            <div className="text-center px-6 max-sm:px-1">
              <h2 className="text-2xl font-bold mb-4 max-sm:text-sm max-sm:mb-1">
                Hello, Friend!
              </h2>
              <p className="mb-6 max-sm:mb-1">
                Enter your personal details and start your journey with us
              </p>
              <span className="text-sm">Already have an account?</span>
              <button
                onClick={() => setIsSignUp(false)}
                className="font-bold underline"
              >
                Sign In
              </button>
            </div>
          )}
        </div>

        {/* RIGHT FORM AREA */}
        <div
          style={{ willChange: "transform" }}
          className={`absolute z-0 right-0 top-0 w-2/3 h-full max-sm:w-full max-sm:pt-32 max-sm:h-[80%] p-8 transition-transform duration-700 ease-in-out ${
            isSignUp
              ? "-translate-x-1/2 max-sm:translate-x-0 max-sm:-translate-y-[20%]"
              : "translate-x-0 max-sm:translate-y-0"
          }`}
        >
          {!isSignUp ? (
            <>
              <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
              <div className="space-y-4">
                <input
                  className="w-full border rounded px-4 py-2 outline-[#1976D2]"
                  placeholder="Username"
                  value={loginData.username}
                  onChange={(e) =>
                    setLoginData({ ...loginData, username: e.target.value })
                  }
                />

                <FormControl
                  sx={{ width: "100%", height: "41px" }}
                  variant="outlined"
                  hiddenLabel
                >
                  <OutlinedInput
                    sx={{
                      outline: "none",
                      "& .MuiOutlinedInput-input": {
                        py: "8px",
                        outline: "black",
                      },
                    }}
                    id="outlined-adornment-password"
                    type={showPassword ? "text" : "password"}
                    value={loginData.password}
                    onChange={(e) =>
                      setLoginData({ ...loginData, password: e.target.value })
                    }
                    placeholder="password"
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          onMouseUp={handleMouseUpPassword}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    }
                  />
                </FormControl>
                {error.hasError ? (
                  <p className="text-red-500">
                    <span className="mr-1">
                      <ErrorOutlineIcon />
                    </span>
                    {error.errorMessage}
                  </p>
                ) : (
                  ""
                )}
                <button
                  className="w-full bg-[rgb(25,118,210)] text-white py-2 rounded font-bold"
                  onClick={() => handleLogin(loginData)}
                  disabled={loading}
                >
                  LogIn
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold mb-6 text-center">
                Create Account
              </h2>
              <div className="space-y-4">
                <div
                  className="w-1/3 mx-auto aspect-square object-cover"
                  onClick={handleDivClick}
                >
                  {registerData.image == null ? (
                    <div className="bg-[#c1c4c8] w-fit mx-auto rounded-full p-4">
                      <PersonIcon sx={{ width: "100%", height: "100%" }} />
                    </div>
                  ) : (
                    <img
                      src={
                        registerData.image
                          ? URL.createObjectURL(registerData.image)
                          : ""
                      }
                      alt="Profile"
                      className="w-full h-full rounded-full"
                    />
                  )}
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setRegisterData({
                        ...registerData,
                        image: e.target.files[0], // ✅ FILE
                      });
                    }
                  }}
                />

                <input
                  className="w-full border rounded px-4 py-2 outline-[#1976D2]"
                  placeholder="Username"
                  value={registerData.username}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      username: e.target.value,
                    })
                  }
                />
                <input
                  className="w-full border rounded px-4 py-2 outline-[#1976D2]"
                  placeholder="Email"
                  value={registerData.email}
                  onChange={(e) =>
                    setRegisterData({ ...registerData, email: e.target.value })
                  }
                />
                <FormControl
                  sx={{ width: "100%", height: "41px" }}
                  variant="outlined"
                  hiddenLabel
                >
                  <OutlinedInput
                    sx={{
                      outline: "none",
                      "& .MuiOutlinedInput-input": {
                        py: "8px",
                        outline: "black",
                      },
                    }}
                    id="outlined-adornment-password"
                    type={showPassword ? "text" : "password"}
                    value={registerData.password}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        password: e.target.value,
                      })
                    }
                    placeholder="password"
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          onMouseUp={handleMouseUpPassword}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    }
                  />
                </FormControl>
                {error.hasError ?? (
                  <p className="text-red-500">
                    <span className="mr-1">
                      <ErrorOutlineIcon />
                    </span>
                    {error.errorMessage}
                  </p>
                )}
                <button
                  className="w-full bg-[#1976D2] text-white py-2 rounded font-bold"
                  onClick={() => handleRegister(registerData)}
                  disabled={loading}
                >
                  Sign Up
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
