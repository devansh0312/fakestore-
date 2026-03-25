import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const LoginForm=()=>{
    const [username,setUsername]= useState('')
    const [password,setPassword]= useState('')
    const navigate = useNavigate()

    const handleSubmit=(e)=>{
        e.preventDefault();
        const storedUserData = localStorage.getItem('user')
        const storedUser = storedUserData ? JSON.parse(storedUserData) : null

        if (storedUser && storedUser.username === username && storedUser.password === password) {
            localStorage.setItem('isAuthenticated', 'true')
            alert('login successful')
            setUsername('')
            setPassword('')
            navigate('/prodlist')
            return
        }

        alert('invalid username or password')
    }
    return(
        <div>
            <form onSubmit={handleSubmit}>
                <h1>Login</h1>
                <div>
                    <label>UserName:</label>
                    <input type='text' value={username} onChange={(e)=>setUsername(e.target.value)}/><br />
                    <label>Password</label>
                    <input type='password' value={password} onChange={(e) => setPassword(e.target.value)}/>
                    <button type='submit'>Login</button>
                    
                </div>
            </form>
            <p>New here? <Link to='/register'>Create an account</Link></p>
        </div>
    );
}
export default LoginForm;
