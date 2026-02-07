import React, { useEffect, useState } from 'react'
import { productServices } from '../services/productServices';
import { NavLink } from 'react-router-dom';

const ProductList = () => {
    const [prd,setprd] = useState([]);
    const [loading,setloading] = useState(false);
    const [error,seterror] = useState("");

    const fetchDataProduct = async ()=>{
        try{
            setloading(true);
            const res = await productServices.getAllproduct();
            res.data
            console.log(res)
            setprd(res);
        }catch(err){
            seterror(err);
            console.log("Faild Fetch From API",err)
        }finally{
            setloading(false);
        }
    }
    useEffect(()=>{
        fetchDataProduct();
    },[])
    if(loading){
        return <p className=' text-2xl text-gray-700 text-center'>Loding</p>
    }
    if(error){
        return <p className=' text-2xl text-red-500 text-center'>{error}</p>
    }
  return (
    <div className=' w-full h-screen p-5'>
        <div className=' w-[60%] h-auto  mx-auto'>
            <div className=' w-full h-auto flex justify-between items-center'>
                <h2 className=' text-3xl font-medium'>ProductList</h2>
                <NavLink to={'/add'} className=' bg-blue-500 text-white px-6 rounded-[3px] py-2'>Add New</NavLink>
            </div>
            <table className=' w-full h-auto mt-4'>
                <thead>
                    <tr className=' bg-blue-500'>
                        <th className=' py-3.5 text-white text-2xl border-[1px] border-black'>PRD_ID</th>
                        <th className=' py-3.5 text-white text-2xl border-[1px] border-black'>PRD_IMAGES</th>
                        <th className=' py-3.5 text-white text-2xl border-[1px] border-black'>PRD_NAME</th>
                        <th className=' py-3.5 text-white text-2xl border-[1px] border-black'>PRD_QTY</th>
                        <th className=' py-3.5 text-white text-2xl border-[1px] border-black'>PRD_PRICE</th>
                        <th className=' py-3.5 text-white text-2xl border-[1px] border-black'>ACTION</th>
                    </tr>
                </thead>
                <tbody>
                   {prd.map(item=>(
                    <tr key={item.prd_id}>
                        <td className='py-3.5 text-center text-2xl border-[1px] border-black'>{item.prd_id}</td>
                        <td className=' place-items-center text-2xl border-[1px] border-black'>
                            <img className=' w-15 h-15 object-cover' src={item.prd_image} alt="" />
                        </td>
                        <td className='py-3.5 text-center text-2xl border-[1px] border-black'>{item.prd_name}</td>
                        <td className='py-3.5 text-center text-2xl border-[1px] border-black'>{item.prd_qty}</td>
                        <td className='py-3 text-center text-2xl border-[1px] border-black'>{item.prd_price}$</td>
                        <td className='py-[28px] flex justify-center gap-3.5   border-[1px] border-black'>
                            <button className=' rounded-[5px] cursor-pointer text-white text-xl bg-amber-600 py-2 px-3.5'>Edit</button>
                            <button className=' rounded-[5px] cursor-pointer text-white text-xl bg-red-600 py-2 px-3.5'>Delete</button>
                        </td>

                    </tr>
                   ))}
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default ProductList