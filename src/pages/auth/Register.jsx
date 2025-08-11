import { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Context } from "../../context/GlobalContext";
import { Apple, Facebook, Google } from "../../assets/img";

const Register = () => {
  const navigate = useNavigate();
  const { registerData, setRegisterData } = useContext(Context);

  function handleRegisterSubmit(e) {
    e.preventDefault();
    const data = {
      fullname: e.target.fullname.value,
      email: e.target.email.value,
      password: e.target.password.value,
    };
    setRegisterData(data);
    navigate("/login");
  }

  return (
    <div className="flex w-full absolute top-0 h-[768px]">
      <div className="w-[50%] register"></div>
      <div className="w-[50%] dark-gradient-bg2 flex flex-col gap-[20px] justify-center pl-[30px]">
        <div className="flex flex-col text-center w-[333px] gap-[7px]">
          <h1 className="font-bold text-3xl leading-[130%] text-white pt-20">
            Welcome!
          </h1>
          <p className="font-medium text-sm leading-[140%] text-[#a0aec0]">
          Use these awesome forms to login or create new <br /> account in your project for free.
          </p>
        </div>
<div className="flex flex-col register-bg">
<div className="flex justify-center">
          <img src={Facebook} alt="" />
          <img src={Apple} alt="" />
          <img src={Google} alt="" />
        </div>
        <h1 className="text-white text-center">or</h1>
        <form onSubmit={handleRegisterSubmit} className="flex flex-col gap-[25px]">
          <label>
            <p className="font-medium text-sm leading-[140%] text-white pl-2">
              Name
            </p>
            <input
              name="fullname"
              className="w-[349px] h-[49px] px-5 py-0 rounded-[20px] outline-none border-white border-2 backdrop-blur-[42px] text-white"
              type="text"
              placeholder="Your full name"
              required
            />
          </label>
          <label>
            <p className="font-medium text-sm leading-[140%] text-white pl-2">
              Email
            </p>
            <input
              name="email"
              className="w-[349px] h-[49px] px-5 py-0 rounded-[20px] outline-none border-white border-2 backdrop-blur-[42px] text-white"
              type="email"
              placeholder="Your email address"
              required
            />
          </label>
          <label>
            <p className="font-medium text-sm leading-[140%] text-white pl-2">
              Password
            </p>
            <input
              name="password"
              className="w-[349px] h-[49px] px-5 py-0 rounded-[20px] outline-none border-white border-2 backdrop-blur-[42px] text-white"
              type="password"
              placeholder="Your password"
              required
            />
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-10 h-5 bg-blue-500 rounded-full peer-checked:bg-blue-600 relative transition-all duration-300">
              <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full transition-all duration-300 peer-checked:translate-x-5"></div>
            </div>
            <span className="text-white text-sm">Remember me</span>
          </label>
          <button
            type="submit"
            className="bg-[#0075ff] w-[350px] h-[40px] backdrop-blur-[120px] px-[7px] py-0 rounded-xl font-bold text-[9px] leading-[150%] text-center text-white"
          >
            SIGN UP
          </button>
        </form>
</div>
        <p className="font-medium text-sm leading-[140%] pl-20 text-[#a0aec0]">
          Already have an account?{" "}
          <Link to="/login" className="text-white">
            Sign in
          </Link>
        </p>
        <div className="text-white">
          <p>
            @ {new Date().getFullYear()}, Made with ❤️ by Simmmple & Creative Tim
            for a better web
          </p>
          <div className="flex gap-[46px] justify-center">
            <p>Marketplace</p>
            <p>Blog</p>
            <p>License</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;