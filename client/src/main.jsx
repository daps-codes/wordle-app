import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Begin from './pages/Begin.jsx'
import Game from './pages/Game.jsx'
import Result from './pages/Result.jsx'
import Bye from './pages/Bye.jsx'
import Register from './pages/register.jsx'
import Login from './pages/login.jsx'
import Profile from './pages/profile.jsx'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import EditProfile from './pages/editProfile.jsx'

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />  
    },
    {
        path: "/begin",
        element: <Begin />
    },
    {
        path: "/game",
        element: <Game />
    },
    {
        path: "/result",
        element: <Result />
    },
    {
        path: "/bye",
        element: <Bye />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/profile",
        element: <Profile />
    },
    {
        path: "/edit-profile",
        element: <EditProfile />
    }
])

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
)
