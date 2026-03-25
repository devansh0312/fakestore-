import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const RegisterForm = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
    })
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        localStorage.setItem('user', JSON.stringify(formData))
        alert('registration successful')
        setFormData({
            username: '',
            email: '',
            password: '',
        })
        navigate('/login')
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <h1>Register</h1>
                <label>UserName:</label>
                <input
                    type='text'
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                /><br />
                <label>Email:</label>
                <input
                    type='email'
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                /><br />
                <label>Password:</label>
                <input
                    type='password'
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                /><br />
                <button type='submit'>Register</button>
            </form>
            <p>Already have an account? <Link to='/login'>Login</Link></p>
        </div>
    )
}

export default RegisterForm
