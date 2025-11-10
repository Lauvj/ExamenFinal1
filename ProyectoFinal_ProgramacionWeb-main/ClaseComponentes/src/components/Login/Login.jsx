import './Login.css';
import { Link } from 'react-router'
import { useNavigate } from "react-router"
import { useState } from 'react';



function Login(props) {
  const navigate = useNavigate();

 
  const [campo, setCampo] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState({});

  const [isRegistering, setIsRegistering] = useState(false);

  const getUser = () => {
    fetch("http://localhost:3000/usuarios")
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch((err) => console.log(err));
  };

  const validateUser = () => {
    if (campo === "juan" && password === "1234") {
      navigate("/dashboar", { state: { nombreUsuario: campo } });
    } else {
      alert("Acceso denegado");
    }
  };

  const registerUser = () => {
    alert("Usuario registrado correctamente ✅");
    setIsRegistering(false);
  };

  return (
    <div className="login-container">
      <div className="header">
        <div className="bank-icon">🏦</div>
        <h1>Estebanquito Bank</h1>
        <p>Tu plata, tus reglas, tu Estebanquito.</p>
      </div>

      <div className="login-card">
        {!isRegistering ? (
          <>
            <h2>Bienvenido</h2>
            <label>Correo</label>
            <input
              type="text"
              value={campo}
              onChange={(e) => setCampo(e.target.value)}
              placeholder="esteban@example.com"
            />

            <label>Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />

            <button onClick={validateUser}>Iniciar sesión</button>
            <p className="register-link">
              ¿No tienes cuenta?{" "}
              <span onClick={() => setIsRegistering(true)}>
                Regístrate
              </span>
            </p>
          </>
        ) : (
          <>
            <h2>Crear cuenta</h2>
            <label>Nombre completo</label>
            <input type="text" placeholder="Juan Pérez" />

            <label>Correo electrónico</label>
            <input type="email" placeholder="juan@example.com" />

            <label>Contraseña</label>
            <input type="password" placeholder="••••••••" />

            <button onClick={registerUser}>Registrarse</button>
            <p className="register-link">
              ¿Ya tienes cuenta?{" "}
              <span onClick={() => setIsRegistering(false)}>
                Inicia sesión
              </span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default Login;