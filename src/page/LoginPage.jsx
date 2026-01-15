import { useNavigate } from "react-router-dom"

export default function Login({ setAuth }) {
    const navigate = useNavigate()

    const loginAsAdmin = () => {
        setAuth({ isAuth: true, role: "admin" })
        navigate("/admin")
    }

    const loginAsUser = () => {
        setAuth({ isAuth: true, role: "user" })
        navigate("/")
    }

    return (
        <div>
            <h2>LOGIN</h2>
            <button onClick={loginAsAdmin}>Admin</button>
            <button onClick={loginAsUser}>User</button>
        </div>
    )
}
