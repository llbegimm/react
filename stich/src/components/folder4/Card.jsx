import React from 'react'
import './card.css'
import tulpan from '../../assets/tulpan.jpg'
import pusto from '../../assets/pusto.png'
import vector from '../../assets/Vector 4.png'



function Card() {
  return (
    <div> 
      <div className="section2">
         <div className="Card">
           <div className="mini">
            <h1 className="aki"> Акционные <br />
            предложения </h1>
            <img src={vector} alt="" className="lini" />
            <p className="pi"> При заказе свадебного  предоставляется скидка на <br />
            букет невесты и бутоньерку в размере 30%</p>
            <button className="btn-Card"> заказать оформление </button>
          </div>
          <div className="mini2">
            <img src={tulpan} alt="" />
          </div>
         </div>
         <div className="pustoy"></div>
      </div>
    </div>
  
  )
}

export default Card