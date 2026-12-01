import React from 'react';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function HomeClients() {
    const[data,setData] =useState([])
    useEffect(()=>{
        axios.get('http://localhost:5000/clients')
        .then(res=>{
            setData(res.data)
        })
        .catch(err=>{
            console.log(err)
        })
    }, [])

  return (
        <div className="container-fluid bg-primary vh-100 vw-100">
            <h3>Clients</h3>
            <div className='d-flex justify-content-end'>
                <Link className='btn btn-success' to='/create'>Add Client</Link>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Nom</th>
                        <th>Prenom</th>
                        <th>Sexe</th>
                        <th>Age</th>
                        <th>Action</th>
                </tr>
                </thead>
                <tbody>
                    {data.map(client => (
                        <tr key={client.id}>
                            <td>{client.id}</td>
                            <td>{client.nom}</td>
                            <td>{client.prenom}</td>
                            <td>{client.sexe}</td>
                            <td>{client.age}</td>
                            <td>
                                <Link className="btn btn-success" to={`/read/${client.id}`} >read</Link>
                                <Link className="btn btn-success" to={`/edit/${client.id}`} >edit</Link>
                                <button className="btn btn-danger">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </div>
  );
}
export default HomeClients;