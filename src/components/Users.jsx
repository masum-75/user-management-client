import React, { use, useState } from 'react';

const Users = ({userPromise}) => {
    const initialUsers =use(userPromise);
   const [users, setUsers] = useState(initialUsers)
    

    const handleAddUser =(e) =>{
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        console.log(name,email);
        const newUser ={name,email}

        fetch('http://localhost:5000/user',{
            method: "POST",
            headers : {
                "content-type": "application/json"
            },
            body:JSON.stringify(newUser)
        })
        .then( res => res.json())
        .then(data =>{
            console.log('data after post', data)
            const newUsers = [...users, data];
            setUsers(newUsers);
            e.target.reset();
        })
    }
    return (
        <div>
            <div>
                <h2>Add a User</h2>
                <form onSubmit={handleAddUser}>
                    <input type="text" name='name' />
                    <br />
                    <input type="email" name="email" id="" />
                    <br />
                    <button>Add User</button>
                </form>
            </div>
            <div className="">
                {
                    users.map(user=><p key={user.id}>Name: {user.name} Email:{user.email}</p>)
                }
            </div>
        </div>
    );
};

export default Users;