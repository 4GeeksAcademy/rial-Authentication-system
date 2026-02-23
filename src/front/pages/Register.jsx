import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';

export const Register = () => {

    const navigate = useNavigate()
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async () => {
        // Aquí puedes agregar la lógica para manejar el registro, como enviar los datos a tu backend.
        let payload = {
            email: email,
            password: password,
            is_active: true
    }
    if (accessToken) {
        payload.accessToken = accessToken
    }
    try {
        let response = await fetch("https://studious-spoon-w5pwp74p969354qg-3001.app.github.dev/api/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        })
        if (response.ok) {
            let data = await response.json()
            console.log("Registro exitoso:", data)
            alert("Registro exitoso")
        } else {
            let errorData = await response.json();
            console.error("Error en el registro:", response.statusText)
            alert("Error en el registro: " + (errorData.msg || errorData.message || "Unknown error"))
            // Aquí puedes manejar los errores, como mostrar un mensaje de error al usuario.
        }
    } catch (error) {
        console.error("Error en la solicitud de registro:", error)
        // Aquí puedes manejar los errores de red u otros errores inesperados.
    }
    }

    return (
        <div className="text-center mt-5">
            <h1 className="display-4">Register Page</h1>
            <p className="lead">
                This is the register page. You can add your registration form here.
            </p>
            <div className='row justify-content-center mt-4'>
                <div className="col-md-4 text-start">
                    <label htmlFor="emailInput" className='form-label fw-bold'>Email:</label>
                    <input
                        type="email"
                        className="form-control"
                        id="emailInput"
                        placeholder='yourEmail@ejemplo.com'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <label htmlFor="passwordInput" className='form-label fw-bold mt-2'>Password:</label>
                    <input
                        type="password"
                        className="form-control"
                        id="passwordInput"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
            </div>
            <button className='btn btn-primary mt-4' onClick={() => handleRegister()}>
                Register
            </button>
            <br />
            <button className='btn btn-primary mt-4' onClick={() => navigate("/")}>
                Go back to Home
            </button>
        </div>
    )
}