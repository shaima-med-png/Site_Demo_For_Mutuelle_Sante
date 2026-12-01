import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Create() {
    const [values, setValues] = useState({ nom: '', prenom: '', age: '', sexe: '', username: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (event) => {
        setValues({ ...values, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        await axios.post('http://localhost:5000/add_user', values);
        navigate('/clients');
    };

    return (
        <div className='container vh-100 vw-100 bg-primary'>
            <div className='row'>
                <h3>Add Client (Register)</h3>
                <form onSubmit={handleSubmit}>
                    <div className='form-group my-3'>
                        <label htmlFor='nom'>Nom</label>
                        <input type='text' name='nom' onChange={handleChange} id='nom' required className="form-control" />
                    </div>
                    <div className='form-group my-3'>
                        <label htmlFor='prenom'>Prenom</label>
                        <input type='text' name='prenom' onChange={handleChange} id='prenom' required className="form-control" />
                    </div>
                    <div className='form-group my-3'>
                        <label htmlFor='age'>Age</label>
                        <input type='number' name='age' onChange={handleChange} id='age' required className="form-control" />
                    </div>
                    <div className='form-group my-3'>
                        <label htmlFor='sexe'>Sexe</label>
                        <input type='text' name='sexe' onChange={handleChange} id='sexe' required className="form-control" />
                    </div>
                    <div className='form-group my-3'>
                        <label htmlFor='username'>Username (اسم المستخدم)</label>
                        <input type='text' name='username' onChange={handleChange} id='username' required className="form-control" />
                    </div>
                    <div className='form-group my-3'>
                        <label htmlFor='password'>Password (كلمة المرور)</label>
                        <input type='password' name='password' onChange={handleChange} id='password' required className="form-control" />
                    </div>
                    <button type='submit' className='btn btn-success mt-3'>Save & Register</button>
                </form>
            </div>
        </div>
    );
}

export default Create;