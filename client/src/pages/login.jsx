import { useEffect } from "react"
import { useNavigate, useLocation, Link } from "react-router-dom"

const server_url = "http://localhost:3000"

function Login(){
    const navigate = useNavigate();
    const location = useLocation();

    async function handleSubmit(event){
    event.preventDefault();

    const userObj = Object.fromEntries(new FormData(event.target).entries());
    const url = `${server_url}/auth/login`

    try{
        let response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userObj)
        });

        if(!response.ok){
            throw new Error(`Response Status: ${response.status}`)
        }
        
        const result = await response.json()

        document.getElementById('response').textContent = "";
        localStorage.setItem('token', result.token)
        
        // Checks if the streak has already been updated for the day
        if(localStorage.getItem('updatedStreak') == null){
            // Update the user streak
            const streakUrl = `${server_url}/data/update-streak`
            const streakResponse = await fetch(streakUrl, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${result.token}`
                },
                body: JSON.stringify({"won": localStorage.getItem('won')})
            });

            if(!streakResponse.ok){
                throw new Error(`Response Status: ${streakResponse.status}`)
            }

            // Sets the flag for the streak being updated to avoid multiple streak updates in a day
            localStorage.setItem('updatedStreak', 'true');
        }
        navigate('/profile')
    }catch(error){
        document.getElementById('response').textContent = "Username or Password is incorrect.";
    }
}

    useEffect(()=>{
       
        const { message } = location.state || {};
        document.getElementById('response').textContent = message;
    }, []);

    

    return(
        <div id="auth" className="container">
            <p id="response"></p>
            <h3>Log In</h3>
            <form onSubmit={handleSubmit} id="login" action='' className="form" method="post">

                <div className="field">
                <label htmlFor="email">Email Address</label>
                <input type="email" name="email" placeholder="user@example.com" required></input>
                </div>

                <div className="field">
                <label htmlFor="password">Password</label>
                <input type="password" name="password" required></input>
                </div>
                <input className="button" type="submit" value={"Log In"}/>
                <p>Not a user? <Link to="/register">Register</Link></p>
            </form>
        </div>
    )
}

export default Login