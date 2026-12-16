import { useEffect } from 'react'

const server_url = "http://localhost:3000"

function profile(){
    //
    useEffect(()=>{
        async function fetchData(){
        const token = localStorage.getItem('token');
        const url = `${server_url}/profile`

        try{
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Authorization': `${token}`
                }
            });

            if(!response.ok){
                throw new Error(`Response Status: ${response.status}`)
            }

            const result = await response.json();

            // update page with details
            document.getElementsByClassName('profile-pic')[0].src = "https://i.pinimg.com/736x/00/0e/75/000e751a1853076113bdeb7d25a5e29e.jpg"
            document.getElementById('name').textContent = result.name
            document.getElementById('email').textContent = result.email
            document.getElementById('date').textContent = result.date_joined
            document.getElementById('streak').textContent = `${result.streak}`
        }catch(error){
            console.log(error)
        }
        }
        fetchData()
    },[])

    return(
        <div id="profile-page">

            <div className='inner-container'>
                <div className="profile-pic-wrapper">
                    <img className="profile-pic" src={null} />
                </div>
                    
                

                <div id='content'>
                
                <p id="name"></p>

                <div id="center">
                    <div>
                    <label>Email Address
                        <p id="email"></p>
                    </label>
                    <label>Date Joined
                        <p id="date"></p>
                    </label>
                    </div>
                    <button className="button edit-btn">Edit</button>
                </div>

                <label id="streak-label">Streak
                <p id="streak"></p>days
                </label>
                </div>
            </div>
        </div>
    )
}

export default profile