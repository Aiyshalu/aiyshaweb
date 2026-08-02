'use client';
import { createContext,useContext,useEffect,useMemo,useState } from 'react';
import { Product } from '../lib/products';
type Item=Product&{quantity:number};
const CartContext=createContext<any>(null);
export function CartProvider({children}:{children:React.ReactNode}){const [items,setItems]=useState<Item[]>([]);useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem('fruit-cart')||'[]'))}catch{}},[]);useEffect(()=>{localStorage.setItem('fruit-cart',JSON.stringify(items))},[items]);const add=(p:Product,quantity=1)=>setItems(x=>{const old=x.find(i=>i.id===p.id);return old?x.map(i=>i.id===p.id?{...i,quantity:i.quantity+quantity}:i):[...x,{...p,quantity}]});const update=(id:string,q:number)=>setItems(x=>q>0?x.map(i=>i.id===id?{...i,quantity:q}:i).filter(i=>i.quantity>0):x.filter(i=>i.id!==id));const remove=(id:string)=>setItems(x=>x.filter(i=>i.id!==id));const value=useMemo(()=>({items,add,update,remove,clear:()=>setItems([]),count:items.reduce((a,i)=>a+i.quantity,0),total:items.reduce((a,i)=>a+i.quantity*i.price,0)}),[items]);return <CartContext.Provider value={value}>{children}</CartContext.Provider>}
export const useCart=()=>useContext(CartContext);
