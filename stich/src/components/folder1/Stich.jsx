import React from 'react'
import './Stich.css'
import img from '../../assets/liniya.png'
import img2 from '../../assets/cvetook.png'
import inst from '../../assets/inst.png'
import knopka from '../../assets/knopka.png'
import bb from '../../assets/bbb.png'
import krs from '../../assets/kras.png'

function Stich() {
    return (
        <div>
            <div className='footer'>
                <div className="footer1">
                    <div className='footer2'>
                        <img src={img} alt="" />
                        <img src={img2} alt="" />
                        <img src={img} alt="" />
                        <h4>ВЕСНА ВСЕГДА </h4>
                    </div>
                    <ul>
                        <li>УСЛУГИ</li>
                        <li>АКЦИИ</li>
                        <li>КОМПОЗИЦИИ</li>
                        <li>ПОДАРОЧНЫЕ КАРТЫ</li>
                        <li>НАШИ ПАРТНЕРЫ   </li>
                    </ul>
                    <h5 className='h5'>+7(916)392 17 77</h5>
                </div>
                <div className="h1">
                    <h1>ФЛОРИСТИКА <br />
                        C ДУШОЙ</h1>
                </div>

                <button className='button'>СМОТРЕТЬ РАБОТЫ</button>
                <div className='konecc'>
                    <img className='ins' src={inst} alt="" />
                    <img className='knopk' src={knopka} alt="" />
                    <img className='bb' src={bb} alt="" />
                </div>
                   <img className='dlina' src={krs} alt="" />
                <div>
                </div>








            </div>

        </div>


    )
}

export default Stich