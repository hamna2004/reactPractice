import { useState , useEffect } from "react";
import axios from 'axios';
import './App.css';
import StudentDashboard from './components/StudentDashboard.js'
import View from './components/View.js'
import Edit from './components/Edit.js'


function App() {
  

      const [users, setUsers] = useState([]);
      const [viewUser, setviewUser] = useState(null);
      const [editUser, setEditUser] = useState(null);



      useEffect(() => {

        async function fetchApi() {

          const response = await axios.get('https://jsonplaceholder.typicode.com/users');
          setUsers(response.data);
      
        }
        fetchApi()
      } ,[])

        

      async function deleteButton(id) {

        await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);

        setUsers(users.filter(user => {
          return user.id !== id;
        }))

      }


      async function viewButton(user) {
        setviewUser(user);
      }

      async function editButton(user) {
        setEditUser(user);
      }

      async function submitButton (e) {
        e.preventDefault();
        
        const data = new FormData(e.target);
        
        const updatedUser = {
          ...editUser,
          name: data.get("name") || editUser.name,
          email: data.get("email") || editUser.email,
          username: data.get("username") || editUser.username,
          phone: data.get("phone") || editUser.phone,
        };
        // Copy everything from editUser Then replace only name email username phone

        
        const response = await axios.put(`https://jsonplaceholder.typicode.com/users/${editUser.id}`, updatedUser);
        
        // Can write : setUsers(users.map(u => u.id === editUser.id ? updatedUser : u));
        // But Below is Better as it exactly copies DB :     
        setUsers(users.map(u => u.id === editUser.id ? response : u));

        setEditUser(null);

      }



      if (viewUser) {
        return (
          <View viewUser ={viewUser} setviewUser={setviewUser}/>
        );

      }


      return (
        <>

        <StudentDashboard users = {users} deleteButton={deleteButton} viewButton={viewButton} editButton={editButton}/>

        {editUser && (
            <Edit editUser={editUser} setEditUser= {setEditUser} submitButton= {submitButton} />
          )}
        
        
        </>
        

      );

    
    
  
}

export default App;
