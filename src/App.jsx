import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useEffect, useState } from "react"

import Home from "./page/HomePage.jsx"
import About from "./page/AboutPage.jsx"
import Login from "./page/LoginPage.jsx"
import Admin from "./page/AdminPage.jsx"
import Nav from "./component/Nav"
import ProtectedRoute from "./security/ProtectedRoute.jsx"

const AUTH_KEY = "auth"

export default function App() {
    const [auth, setAuth] = useState({
        isAuth: false,
        role: null,
    })

    // load auth dari localStorage saat app start
    useEffect(() => {
        const storedAuth = localStorage.getItem(AUTH_KEY)
        if (storedAuth) {
            setAuth(JSON.parse(storedAuth))
        }
    }, [])


    // simpan auth setiap berubah
    useEffect(() => {
        if (auth.isAuth) {
            localStorage.setItem(AUTH_KEY, JSON.stringify(auth))
        } else {
            localStorage.removeItem(AUTH_KEY)
        }
    }, [auth])

    return (
        <BrowserRouter>
            <Nav auth={auth} setAuth={setAuth} />

            <Routes>

                <Route path="/login" element={<Login setAuth={setAuth} />} />

                <Route
                    path="/"
                    element={
                        <ProtectedRoute
                            isAuth={auth.isAuth}
                            role={auth.role}
                            allowRoles={["admin"]}
                        >
                            <Home />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/about"
                    element={
                        <ProtectedRoute
                            isAuth={auth.isAuth}
                            role={auth.role}
                            allowRoles={["admin"]}
                        >
                            <About />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute
                            isAuth={auth.isAuth}
                            role={auth.role}
                            allowRoles={["admin"]}
                        >
                            <Admin />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    )
}
