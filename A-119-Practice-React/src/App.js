import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';

function App() {
 const students =[
{name:"Hasib", class:"8",bio:"s fnwuefh buweehroiv bwreuhyr ", age:"17",profation:" Founder =>IT Company" }, 
{name:"Mahfuz", class:"8",bio:"s fnwuefh buweehroiv bwreuhyr ", age:"17",profation:"Co-Founder" },
{name:"Ab Ahad", class:"8",bio:"s fnwuefh buweehroiv bwreuhyr ", age:"17",profation:"Sellsman"},
{name:"Siraj", class:"11",bio:"fgwv nefh buweehroiv bwreuhyr ", age:"18",profation:"App Developer" },

{name:"Raisa", class:"-1",bio:"ro fwiv bwreuhyr ", age:"5", profation:"Student" } ,
{name:"Raisa", class:"-1",bio:"ro fwiv bwreuhyr ", age:"5", profation:"Student" } ,
{name:"Raisa", class:"-1",bio:"ro fwiv bwreuhyr ", age:"5", profation:"Student" } ,
{name:"Raisa", class:"-1",bio:"ro fwiv bwreuhyr ", age:"5", profation:"Student" } 
 ]
  return (
    <div className="App">
      <header className="App-header">
      
        

        {
          students.map(st=> <Student name={st.name} class={st.class} age={st.age} bio={st.bio} key={st.id} profation={st.profation}   ></Student>)
        }
        <Count></Count>
        <User></User>
        
      </header>
    </div>
  );
}

function Count(){
  const [count, setCount] =useState(0)
  const handleClick = () => setCount(count+1)
  return (
    <div> 
      <h4> 😭:{count } </h4>
      <button style={{marginBottom:'15px'}} onClick={ () => setCount(count+1) } > increase </button>
      <button style={{marginBottom:'15px'}} onClick={ () => setCount(count-1) } > Dicreace </button>
    </div>
  )
}


function Student (props){
  return(
    <div style={{backgroundColor:'cyan',marginBottom:'4px',height:'270',width:'300'}}>
      <h1> Name:{props.name}  </h1>
      <h2> {props.profation} </h2>
      <h3> Class:{props.class} </h3>
      <h5> Age:{props.age} </h5>
      <p> Bio: {props.bio} </p>

    </div>
  )
}

function User (){
  const [users ,setUsers] = useState([])
  useEffect( ()=>{
fetch('https://jsonplaceholder.typicode.com/users')
.then(res=> res.json())
.then(data => setUsers(data))

  },[])

  return(
    <div>
      <h1> Dynamic Users:{users.lenght} </h1>
      <ol>
        {
          users.map(user=> <li> {user.name} </li>)
        }
      </ol>

      <ul>
        {
          users.map(user=> <li> {user.id} </li>)
        }
      </ul>

      <ol>
        {
          users.map(user=> <li> {user.email} </li>)
        }
      </ol>

    </div>
  )
}

export default App;
