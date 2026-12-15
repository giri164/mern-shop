import Button from './Button'
import {useEffect,useRef} from 'react'
export default function ConfirmDialog({open,title,message,confirmText,cancelText,loading,onConfirm,onCancel}){
 const ref=useRef()
 useEffect(()=>{if(open)ref.current.showModal();else ref.current.close()},[open])
 return <dialog ref={ref} onCancel={e=>{e.preventDefault();if(!loading)onCancel()}} className="m-auto max-w-sm p-6 rounded-xl backdrop:bg-black/40"><h2 className="font-bold">{title}</h2><p className="my-4">{message}</p><div className="flex gap-2"><Button variant="secondary" onClick={onCancel} disabled={loading}>{cancelText}</Button><Button loading={loading} onClick={onConfirm}>{confirmText}</Button></div></dialog>
}
