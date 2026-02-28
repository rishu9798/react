// import React from 'react'

function Table() {
    const itemsSold = [
          { id: 1, name: "iPhone 14", price: 1200, qty: 22 },
          { id: 2, name: "iPad Pro", price: 800, qty: 18 },
          { id: 3, name: "Macbook Air", price: 1500, qty: 7 },
          { id: 4, name: "Samsung S23", price: 1100, qty: 16 },
          { id: 5, name: "Dell Inspiron 5590", price: 1200, qty: 5 }
        ];


     const AllPrice = itemsSold.map((num)=>{
        return   num.price*num.qty;
     }   );

     const revenue = AllPrice.reduce((acc,curr)=>{
         return acc+curr
     },0 )
  return (
    <>
       <div className="App">
<table border="1">
  <thead>
  <tr>
    <th>id</th>
    <th>Name</th>
    <th>Price</th>
    <th>Quatity</th>
    {/* <th colSpan={4}>revenue</th> */}
  </tr>
  </thead>
  <tbody>
  {itemsSold.map((num)=>(
       <tr key={num.id}>
        <td>
          {num.id}
        </td>
        <td>{num.name}</td>
        <td>{num.price}</td>
        <td>{num.qty}</td>
         {/* <td>{num.price * num.qty}</td> */}
       </tr>
   ))}
   <tr>
   <td>Total Revenue:</td>
   <td colSpan={3}>{revenue}</td>
   </tr>
</tbody>
  </table>
    
     
  
    
    

     {/* console.log(revenue); */}
     
     
    </div>
    </>
  )
}

export default Table;
