import React from 'react'
import './vaza.css'
import flower from '../../assets/pion.jpg'
import flower1 from '../../assets/gul.jpg'
import flower2 from '../../assets/gul2.jpg'
import flower3 from '../../assets/gul3.jpg'
import flower4 from '../../assets/gul4.jpg'
import vector from '../../assets/Vector 4.png'

function Vaza() {
    return (
        <div>
            <div>
                <div className="card2">
                    <div className="cardpart">
                        <div className="minis2">
                            <img src={flower} alt="" />
                        </div>
                        <div className="pustoy1"></div>
                        <div className="minil">
                            <h1 className="akis">  композиции и <br />
                                шляпные коробки </h1>
                            <img src={vector} alt="" className="linil" />
                            <p className="piri"> Композиции могут собираться в любой таре: корзинке, шляпной коробке, вазочке
                                <br /> или декоративных ящиках. Их нет необходимости ставить в вазу, как букеты,<br />
                                потому что цветы питаются при помощи специальной флористической губки
                                под названием оазис. <br />
                                Композиции очень удобные для подарка, или оформления мероприятия.</p>
                            <button className="btn-Cards"> заказать </button>
                            <div className="galereya">
                                <img src={flower1} alt="" />
                                <img src={flower2} alt="" />
                                <img src={flower3} alt="" />
                                <img src={flower4} alt="" />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Vaza