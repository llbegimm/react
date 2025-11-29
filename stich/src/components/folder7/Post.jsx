import React from 'react'
import './post.css'
import postt from '../../assets/postav.png'

function Post() {
  return (
    <div>
    <div className='post'>
      <div className="text-post">
        <h1>НАШИ ПОСТАВЩИКИ</h1>
      </div>
      <div className="foofo">
        <img src={postt} alt="" />
      </div>
    </div>
</div>
  )
}

export default Post