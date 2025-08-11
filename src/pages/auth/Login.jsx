import { useContext } from "react";
import { useCookies } from "react-cookie";
import { useNavigate, Link } from "react-router-dom";
import { Context } from "../../context/GlobalContext";
import { Button, } from "../../components";

const Login = () => {
  const navigate = useNavigate();
  const [_cookies, setCookie] = useCookies(["token"]);
  const { registerData } = useContext(Context);
  console.log(registerData ? "Registed" : "Not Registed");
  function handleLoginSubmit(e) {
    e.preventDefault();
    const data = {
      email: e.target.email.value,
      password: e.target.password.value,
    };

    if (!registerData) {
      if (data.email === "nurillo@gmail.com" && data.password === "123") {
        setCookie("token", data);
        navigate("/");
      }
    } else {
      if (data.email === registerData.email && data.password === registerData.password) {
        setCookie("token", registerData);
        navigate("/");
      }
    }
  }

  return (
    <div className="flex w-full absolute top-0">
      <div className="w-[50%] bg-Register"></div>
      <div className="w-[50%] dark-gradient-bg flex flex-col gap-[28px] justify-center pl-[30px]">
        <div className="flex flex-col gap-[7px]">
          <h1 className="font-bold text-3xl text-white pt-20">Nice to see you!</h1>
          <p className="text-sm text-[#a0aec0]">Enter your email and password to sign in</p>
        </div>

        <form onSubmit={handleLoginSubmit} className="flex flex-col gap-[25px]">
          <div>
            <p className="text-sm text-white pl-2">Email</p>
            <input
              name="email"
              className="w-[349px] h-[49px] px-5 rounded-[20px] border-white border-2 backdrop-blur-[42px] text-white outline-none"
              type="email"
              placeholder="Your email address"
              required
            />
          </div>

          <div>
            <p className="text-sm text-white pl-2">Password</p>
            <input
              name="password"
              className="w-[349px] h-[49px] px-5 rounded-[20px] border-white border-2 backdrop-blur-[42px] text-white outline-none"
              type="password"
              placeholder="Your password"
              required
            />
          </div>

          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-10 h-5 bg-blue-500 rounded-full peer-checked:bg-blue-600 relative transition-all duration-300">
              <div className="absolute right-1 top-1 w-3 h-3  rounded-full transition-all duration-300 peer-checked:translate-x-5"></div>
            </div>
            <span className="text-white text-sm">Remember me</span>
          </label>

          <Button
            type="submit"
            classList={"w-[350px] h-[45px]"}
          >
            SIGN IN
          </Button>
        </form>

        <p className="text-sm pl-20 text-[#a0aec0]">
          Don't have an account?{" "}
          <Link to="/register" className="text-white">Sign up</Link>
        </p>

        <div className="text-white">
          <p>@ {new Date().getFullYear()}, Made with ❤️ by Simmmple & Creative Tim</p>
          <div className="flex gap-[46px] justify-center">
            <p>Marketplace</p>
            <p>Blog</p>
            <p>License </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;