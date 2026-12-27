
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { useCommunications } from "../context/MessagesContext";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [ loginErrors,setLoginErrors ] = useState({}); 

    const navigate = useNavigate();

    const { login } = useAuth();
    const { message1,setMessage1,redirectToTasks,setRedirectToTasks }=  useCommunications();

    const handleLogin = async (e) =>
    {
        e.preventDefault();

        const currentLoginErrors  = { ...loginErrors };

        if( email === "" )
        {
            currentLoginErrors.email = "Email is Mandatory."
        }
        else
        {
            const emailExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if( emailExp.test(email) )
            {
                delete currentLoginErrors.email;
            }
            else
            {
                currentLoginErrors.email = "Email is to be valid."
            }
        }

        if( password === "" )
        {
            currentLoginErrors.password = "Password is Mandatory."
        }
        else
        {
            delete currentLoginErrors.password;
        }

        setLoginErrors(currentLoginErrors);

        if( Object.keys(currentLoginErrors).length > 0 )
        {
            alert( "Errors Exist." );
            return false;
        }

        const res = await loginUser(email, password);

        if( res.data.length === 0 )
        {
            alert("Invalid credentials");
            return;
        }

        const user = res.data[0];

        await login(user);

        if( redirectToTasks )
        {
          setRedirectToTasks(false);
          setMessage1("");
          navigate("/all-tasks-view");
        }
        else
        {
          navigate("/");
        }
    };

  return (

    <div className="container p-5">

        <div className="col-lg-6 p-5 shadow mx-auto text-center">
                  <span className="fw-bold text-secondary mb-1 p-0 mt-0">{message1}</span>
                  <h3>Login</h3>

                  <form onSubmit={handleLogin}>

                    <input
                      type="email"
                      className={`form-control ${loginErrors.email ? ' is-invalid': 'mb-3'} `}
                      placeholder="Email"
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    { loginErrors.email && (
                      <span className={`mb-3 d-flex flex-row justify-content-start ms-1 fw-bold text-danger`}>
                          {loginErrors.email}
                      </span>
                    ) }

                    <input
                      type="password"
                      className={`form-control ${loginErrors.password ? ' is-invalid': 'mb-3'} `}
                      placeholder="Password"
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    { loginErrors.password && (
                      <span className={`mb-3 d-flex flex-row justify-content-start ms-1 fw-bold text-danger`}>
                          {loginErrors.password}
                      </span>
                    ) }

                    <button className="form-control mb-3 text-bg-primary">
                      Login
                    </button>

                    <Link to="/register">
                      <button type="button" className="btn btn-primary">Register</button>
                    </Link>

                  </form>

        </div>

    </div>

  )
}

export default Login