
import React from 'react'
import './App.css'
import Stich from './components/folder1/Stich'
import Folder from './components/folder7/Folder'
import Card from './components/folder4/Card'
import Vaza from './components/folder3/Vaza'
import Uzor from './components/folder5/Uzor'
import Post from './components/folder7/Post'

function App() {
  return (
    <div>
      <Stich/>
       <Uzor/>
    <Card/> 
    <Vaza/>
    <Folder/>
    <Post/>
    {/* <Kon/> */}
    </div>
  )
}

export default App