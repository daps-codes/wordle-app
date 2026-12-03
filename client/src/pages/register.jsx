import { useEffect } from "react"

const server_url = "http://localhost:3000"

function Register(){
    useEffect(()=>{
        const registerEl = document.getElementById('register');
        registerEl.addEventListener('submit', (event)=>{
            event.preventDefault();
            console.log(event);
        })
    }, []);

    return(
        <div id="auth" className="container">
            <h3>Register Now</h3>
            <form id="register" action={`${server_url}/register`} className="form" method="post">
                <div className="field">
                <label htmlFor="username">Username</label>
                <input type="text" name="username" placeholder="Username" required></input>
                </div>

                <div className="field">
                <label htmlFor="email">Email Address</label>
                <input type="email" name="email" placeholder="user@example.com" required></input>
                </div>

                <div className="field">
                <label htmlFor="password">Password</label>
                <input type="password" name="password" required></input>
                </div>
                <input className="button" type="submit" value={"Register"}/>
            </form>
        </div>
    )
}

export default Register