import { useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"

const server_url = "http://localhost:3000"



function Register(){
    
    const navigate = useNavigate();

    async function handleSubmit(event){
            event.preventDefault();
            const formData = new FormData(event.target)
            const userObj = Object.fromEntries(formData.entries());
            const url = `${server_url}/register`;
            try{
                const response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(userObj)
                });

                if(!response.ok){
                    throw new Error(`Response status: ${response.status}`);
                }
                navigate('/login', {state: {message: "Account created successfully. Log in below."} });
                const result = await response.status();
                console.log(result);
                
            }catch(error){
                const responseEl = document.getElementById('response');
                responseEl.innerHTML = "Account already exists. Log In below."
            }
        }

    return(
        <div id="auth" className="container">
            <h3>Register Now</h3>
            <form onSubmit={handleSubmit} id="register" action="" className="form" method="post">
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
                <p id="response"></p>
                <input className="button" type="submit" value={"Register"}/>
                <p>Already a user? <Link to="/login">Log In</Link></p>
            </form>
        </div>
    )
}

export default Register