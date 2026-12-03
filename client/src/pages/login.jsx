const server_url = "http://localhost:3000"

function Login(){
    return(
        <div id="auth" className="container">
            <h3>Log In</h3>
            <form id="login" action={`${server_url}/login`} className="form" method="post">

                <div className="field">
                <label htmlFor="email">Email Address</label>
                <input type="email" name="email" placeholder="user@example.com" required></input>
                </div>

                <div className="field">
                <label htmlFor="password">Password</label>
                <input type="password" name="password" required></input>
                </div>
                <input className="button" type="submit" value={"Log In"}/>
            </form>
        </div>
    )
}

export default Login