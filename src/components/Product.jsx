import React from 'react'

const Product = ({id,name,price,category,rating,image}) => {

  const filledStars = Math.floor(rating);
  const totalStars = 5;

  const addToCart =(name)=>{
    console.log(name);
    
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center text-center hover:shadow-lg transition-shadow">
       <img src={image} alt={name} className="w-32 h-32 object-cover mb-4 rounded" />
      <h2 className="text-lg font-semibold">{name}</h2>
      <p className="text-gray-600">₹ {price}</p>
      <p className="text-sm text-gray-500">{category}</p>

      <div className="flex items-center">
        {
          Array.from({ length: totalStars }, (_, index) => (
            <span key={index}>
              {index < filledStars ? '⭐' : '☆'}
            </span>
          ))
        }
        <span className="ml-2 text-gray-600 text-sm">({rating})</span>
      </div>

      <button className='rounded-lg bg-slate-800 text-white p-2 mt-4' onClick={()=>{addToCart(name)}}>Add to cart</button>
    
    </div>
  )
}

export default Product