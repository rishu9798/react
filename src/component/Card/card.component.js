import style from './Card.module.css';
function Card(props){
        return(
        
         <div className={style.card}>
        <div className={style.top}>
            <img src={props.img} alt='brand logo'/>
            <button>save</button>

        </div>
        <div className={style.center}>
            
            <h2>{props.company}</h2>
            <span>{props.datePosted}</span>
    
            <h3>{props.role}</h3>
            <div className={style.tag}>
                <p>{props.tag1}</p>
                <p>{props.tag2}</p>
            </div>
        </div>
        
  {/* other parts of your card */}

  <div className={style.cardBottom}>
    <div className={style.cardInfo}>
      <h4 className={style.rate}>{props.rate}</h4>
      <p className={style.location}>{props.location}</p>
    </div>
    <button className={style.applyBtn}>Apply Now</button>
  </div>
</div>

        //  </div>
        
        );

}

export default Card;