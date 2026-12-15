export function buttonClasses({variant,fullWidth}={}){
 return 'inline-flex justify-center items-center rounded-xl py-3 px-5 font-semibold '+(variant==='secondary'?'border border-slate-300 bg-white':'bg-primary text-white hover:bg-primary-dark')+(fullWidth?' w-full':'')
}
export default function Button({variant,fullWidth,loading,loadingText,disabled,children,className='',type='button',...props}){
 return <button {...props} type={type} disabled={disabled||loading} className={buttonClasses({variant,fullWidth})+' '+className}>{loading?loadingText||'Please wait…':children}</button>
}
