

import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const nayoks = ['Anowar', 'Bappy' ,'Shakib' , 'Razzak' ,'Jafor', 'Alomgir', 'salman']
const products = [
  {name:"Photoshop" ,price:"$41.99" },
  {name:"Illistoter" ,price:"$41.99" },
  {name:"PDF" , price:"$41.99" }
]

const friends = [ 
  {Name:"Rakib" ,Class:"Eight"},
  {Name:"Rahi" , Class:"Nine"},
  {Name:"Hasib" ,Class:"Six"},
  {Name:" Mijan" ,Class:"Seven"},
  {Name:"Fahim" ,Class:"Ten"}

]
  return (
    <div className="App">
      <header className="App-header">


    <Counter></Counter>

 <ul> {
   nayoks.map(nayok => <li> {nayok} </li> )  
  } 
  {
  products.map(product => <li> {product.name } </li> )
  }
  </ul>  

  {
    products.map(pd => <Product product={pd} ></Product> ) 
  }  
       <Person name="Munaa " Job="Football" ></Person>
       <Person name="Manun" Job="Dorshok " ></Person>   
      

       {
        friends.map(fd => <Friend name= {fd}> </Friend> )
       }

  <Users></Users>

      </header>
    </div>
  );
}

function Friend (props){
  const friendStyle ={
    border:'1px solid gray ',
    borderRadius:'5px',
    backgroundColor:'cyan',
    marginBottom:'20px',
    height:'200px',
    width:'200px'
  }
  const { Name, Class } = props.name
  return (
    <div style={friendStyle}>

      <h1>Name: {Name} </h1>
      <p > Class: {Class} </p>

    </div>
  )
}


function Counter (){
  // Same Code Users A r Akhane hoe
  const [count , setCount ] = useState (0); 
  // Same Code Users A r Akhane hoe

  return (
    <div>
      <h1> 😍 {count}  </h1>
      <button onClick={()=> setCount(count+1)} > Awesome </button>
      <button onClick={()=> setCount(count-1)} > UnAwesome </button>

    </div> 
  )
}
 function Users (){
const [users , setUsers ] = useState ([])
  useEffect ( () =>{
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(data => setUsers(data))

  },[])
  

  return (
    <div>
      <h1> Dynammic Users :{users.length} </h1>
      <ul>
        {
      users.map(users => <li> {users.name }</li>)
        }
      </ul>
    </div>
  )
 }

function Product (props ){
  const productStyle ={
    border:'1px solid gray ',
    borderRadius:'5px',
    backgroundColor:'lightgray',
    height:'200px',
    width:'200px',
      marginBottom:'20px',

  }

  // const {name,price } = props.product;
  return ( <div style={productStyle}>
    <h2> {props.product.name} </h2>
    <h1> {props.product.price} </h1>
    <button> Buy Now </button>
  </div>

  )
}

function Person (props){
  return ( <div style={{border:'2px solid gold' ,margin:'41px'}}>
    <h1> Name : {props.name} </h1>
    <h2> Profession : {props.Job} </h2>
  </div>

  )
}



export default App;
