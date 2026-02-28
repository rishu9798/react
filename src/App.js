// import logo from './logo.svg';
import './App.css';
import Hooks from './customHoooks/Hooks';
import Usememo from './usememo/usememo';
// import Card from './component/Card/card.component.js';
// import Table from './component/table.revenue.js';

function App() {
//   const item =[
//     {
//     img:"https://tse4.mm.bing.net/th/id/OIP.H265cpVRUEyjc55JkK-QpQHaJ3?w=1280&h=1706&rs=1&pid=ImgDetMain&o=7&rm=3",
//     company:"Amazon",
//      datePosted:"5 days ago",
//      role:"ui ux dev",
//      tag1:"senior",
//      tag2:"part time",
//      rate:"$120/hr",
//      location:"mumbai"

//   }
// ]
   return(
   <>
    {/* <div>
      {item.map((num,index)=>{
        return <div key={index}>
          <Card img={num.img} company={num.company} datePosted={num.datePosted} role={num.role} tag1={num.tag1} tag2={num.tag2} rate={num.rate} location={num.location}/>
      
          </div>
      })}
    </div> */}


     <Usememo/>
     <Hooks/>
   </>
   );
}

export default App;
