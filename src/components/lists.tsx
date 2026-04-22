// const people = [
//   'Creola Katherine Johnson: mathematician',
//   'Mario José Molina-Pasquel Henríquez: chemist',
//   'Mohammad Abdus Salam: physicist',
//   'Percy Lavon Julian: chemist',
//   'Subrahmanyan Chandrasekhar: astrophysicist'
// ];

// export default function List() {
//   const listItems = people.map(person =>
//     <li>{person}</li>
//   );
//   return <ul>{listItems}</ul>;
// }

// const fruits=['Olma','Banan','Gilos', 'Mandarin','Qulupnay']

// function FruitList(){
//   return(
//     <ul>
//       {fruits.map((fruit,index) => <li key={index}>{fruit}</li>)}
//     </ul>
//   )
// }
// export default FruitList;
// const users = [
//   {id:1, name:"Muhammadali", age:14},
//   {id:2, name:"Alisher", age:15},
//   {id:3, name:"Mirziyo",age:13},
//   {id:4, name:"Boburjon",age:15},
// ]
// function UsersList(){
//   const kattalar = users.filter(user => user.age >=15);
//   return(
//     <ul>
//     {kattalar.map((user)=> <li key={user.id}>{user.name}</li>)}
//   </ul>
//   )
// }
// export default UsersList;

// import { use, useState } from "react";
// function FruitList(){
//   const[items,setItems]=useState(['Olma','Banan']);
//   const [Value,setValue]=useState('');
//   const [Tozalash, SetTozalash]=useState("");
//   const AddItem=()=>{
//     setItems([...items, Value]);
//   }
//   const Clear=()=>{
//     setItems([]);
//   }
//   return(
//     <div>
//       <input type="text" name="" id="meva" onChange={(e)=> setValue(e.target.value)}/>
//       <button onClick={AddItem}>qo'shish</button>
//       <button onClick={Clear}>Tozalash</button>
//       <ul>
//         {items.map((item,index)=> <li key={index}>{item}</li>)}
//       </ul>
//     </div>
//   )
// }
// export default FruitList;

