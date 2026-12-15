import {useEffect,useState} from 'react'
export default function useCountdown(end){
 const [now,setNow]=useState(Date.now)
 useEffect(()=>{
 if(!end)return
 const timer=setInterval(()=>setNow(Date.now()),500)
 return ()=>clearInterval(timer)
 },[end])
 return end?Math.max(0,Math.ceil((end-now)/1000)):0
}
