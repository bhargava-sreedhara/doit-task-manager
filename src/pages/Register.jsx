import { useState } from "react"
import { checkEmailExists, saveUser } from "../services/authService";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router";

function Register() {

    const [ name,setName ] = useState( "" );
    const [ email, setEmail ] = useState("");
    const [ password, setPassword ] = useState("");
    const [ errors,setErrors ] = useState({});

    const navigateToLogin = useNavigate();

    const confirmRegistration = ()=>{
        toast("User Registered !",{
            onClose: () => {
                navigateToLogin("/login")
            },
            autoClose:3000})        
    }
    const handleRegister = async (e) => {
    e.preventDefault();

    const currentErrors = { ...errors };
    if( name === "" )
    {
        currentErrors.name = "Name is Mandatory.";
    }
    else
    {
        const alphaExp = /^[a-zA-Z\s]+$/;
        if( alphaExp.test(name) )
        {
            delete currentErrors.name;
        }
        else
        {
            currentErrors.name = "Name should only be alphabetics.";
        }
    }

    if( email === "" )
    {
        currentErrors.email = "Email is Mandatory."
    }
    else
    {
        // eslint-disable-next-line no-useless-escape
        const emailExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if( emailExp.test(email) )
        {
            delete currentErrors.email;
        }
        else
        {
            currentErrors.email = "Email is to be valid."
        }
    }

    if( password === "" )
    {
        currentErrors.password = "Password is Mandatory."
    }
    else
    {
        delete currentErrors.password;
    }

    const userExists = await checkEmailExists(email);
    if( userExists.data.length > 0 )
    {
        currentErrors.email = "Email already exists.."
    }

    setErrors(currentErrors);

    if( Object.keys(currentErrors).length > 0 )
    {
        alert( "Errors Exist." );
        return false;
    }

    try
    {
        await saveUser({
            "name": name,
            "email": email,
            "password": password
        });
        confirmRegistration();
    }
    catch(error)
    {
        console.log(error);
    }
    }

    return (

        <div className="container p-5">
            <ToastContainer />
            <div className="col-lg-6 mx-auto text-center shadow p-5">
                <form onSubmit={handleRegister}>

                    <input
                    name="name"
                    className={`form-control ${errors.name ? ' is-invalid': 'mb-3'} `}
                    placeholder="Full Name"
                    onChange={(e) => setName(e.target.value)}
                    />
                    { errors.name && (
                    <span className={"mb-3 d-flex flex-row justify-content-start ms-1 fw-bold text-danger"}>
                        {errors.name}
                    </span>
                    ) }

                    <input
                      type="email"
                      className={`form-control ${errors.email ? ' is-invalid': 'mb-3'} `}
                      placeholder="Email"
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    { errors.email && (
                      <span className="mb-3 d-flex flex-row justify-content-start ms-1 fw-bold text-danger">
                          {errors.email}
                      </span>
                    ) }

                    <input
                      type="password"
                      className={`form-control ${errors.password ? ' is-invalid': 'mb-3'} `}
                      placeholder="Password"
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    { errors.password && (
                      <span className="mb-3 d-flex flex-row justify-content-start ms-1 fw-bold text-danger">
                          {errors.password}
                      </span>
                    ) }

                    <button className="btn btn-primary form-control mb-3">
                            Register
                    </button>                        

                </form>

            </div>
        </div>

  )
}

export default Register