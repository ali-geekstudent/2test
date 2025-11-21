import {useState    ,    useEffect} from 'react'


export default function Users() {
const [users  , setPosts] = useState([])
const [error    , setError] =  useState(null)
const [loading, setLoading] = useState(true)

useEffect(() => {
  fetch('https://jsonplaceholder.typicode.com/posts')
  .then((res) =>{
    if(!res.ok) throw new error['Network error']
    return res.json();
  })
  .then((data) => setPosts(data))
.catch((err) => setError(err.message))
.finally(() => setLoading(false));

}, [])

 return (
    <div>
      <h1>Users</h1>
      {users.map(user => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>Email {user.email}</p>
        </div>
      )
      )  
       }
    </div>
  );
}
