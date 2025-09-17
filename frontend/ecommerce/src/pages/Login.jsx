
import React from 'react'
import { registerFormStyles as styles } from '../styles/registerFormStyles'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'

const Login = () => {
    const [values, setValues] = useState({
        email: '',
        password: ''
    })
    const navigate= useNavigate()
    const handlechanges = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value });
    }
    const handlesubmit=async(e)=>{
        e.preventDefault()
        try{
            const response=await axios.post('http://localhost:3000/auth/login',values)
            if(response.status ==201){
              localStorage.setItem('token',response.data.token)
                navigate('/')
            }
        }
        catch(err){
            console.log(err)
        }
    }
    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h2 className={styles.title}>Login</h2>
                <form className={styles.form} onSubmit={handlesubmit}>
                    <div>
                        <label htmlFor="email" className={styles.label}>Email</label>
                        <input type="email" name="email" id="email" placeholder="Enter email" className={styles.input} onChange={handlechanges}/>
                    </div>
                    <div>
                        <label htmlFor="password" className={styles.label}>Password</label>
                        <input type="password" name="password" id="password" placeholder="Enter Password" className={styles.input} onChange={handlechanges} />
                    </div>
                    <button className={styles.button}>Submit</button>
                </form>
                <div className={styles.footer}>
                    <p className={styles.footerText}>Don't Have Account?</p>
                    <Link to="/register" className={styles.footerLink}>Signup</Link>
                </div>
            </div>
        </div>
    )
}

export default Login