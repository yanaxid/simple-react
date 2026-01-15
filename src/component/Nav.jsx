import { NavLink, useNavigate } from "react-router-dom"

export default function Nav({ auth, setAuth }) {
    const navigate = useNavigate()

    const logout = () => {
        setAuth({ isAuth: false, role: null })
        navigate("/login")
    }

    return (
        <nav style={{ display: "flex", gap: 12}}>

            {auth.isAuth && (
                <>
                    <NavLink to="/">Home</NavLink>

                    {auth.role === "admin" && (

                        <div style={{ display: "flex", gap: 12}}>
                            <NavLink to="/about">About</NavLink>
                            <NavLink to="/admin">Admin</NavLink>
                        </div>

                    )}

                    <button onClick={logout}>
                        Logout
                    </button>
                </>
            )}

        </nav>
    )
}
