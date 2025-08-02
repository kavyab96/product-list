import { useState } from 'react'
import './css/App.css'
import { ProductLst } from './components/ProductLst'
import Navbar from './components/Navbar'
import Header from './components/Header'

function App() {

  return (
    <div className="min-h-screen flex flex-col">
       <Navbar />
       <Header />
    
      
      <main>

      <ProductLst/>
      </main>
    </div>   

  )

  
}

export default App
