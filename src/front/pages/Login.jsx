import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';

export const Login = () => {

    const navigate = useNavigate()
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        // Aquí puedes agregar la lógica para manejar el inicio de sesión, como enviar los datos a tu backend.
        let payload = {
            email: email,
            password: password
    }
    try {
        let response = await fetch("https://studious-spoon-w5pwp74p969354qg-3001.app.github.dev/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        })
        if (response.ok) {
            let data = await response.json()
            console.log("Inicio de sesión exitoso:", data)
            alert("Inicio de sesión exitoso")
            localStorage.setItem("accessToken", data.accessToken) // Guarda el token de acceso en el almacenamiento local
            navigate("/") // Redirige al usuario a la página de inicio después del inicio de sesión exitoso
        } else {
            let errorData = await response.json();
            console.error("Error en el inicio de sesión:", response.statusText)
            alert("Error en el inicio de sesión: " + (errorData.msg || errorData.message || "Unknown error"))
            // Aquí puedes manejar los errores, como mostrar un mensaje de error al usuario.
        }
    } catch (error) {
        console.error("Error en la solicitud de inicio de sesión:", error)
        // Aquí puedes manejar los errores de red u otros errores inesperados.
    }
    }

    return (
        <div className="text-center mt-5">
            <h1 className="display-4">Login Page</h1>
            <p className="lead">
                This is the login page. You can add your login form here.
            </p>
            <div className='row justify-content-center mt-4'>
                <div className="col-md-4 text-start">
                    <label htmlFor="emailInput" className='form-label fw-bold'>Email:</label>
                    <input
                        type="email"
                        className="form-control"
                        id="emailInput"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <label htmlFor="passwordInput" className='form-label fw-bold mt-3'>Password:</label>
                    <input
                        type="password"
                        className="form-control"
                        id="passwordInput"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button className="btn btn-primary mt-3" onClick={handleLogin}>Login</button>
                </div>
            </div>
        </div>
    );
};

