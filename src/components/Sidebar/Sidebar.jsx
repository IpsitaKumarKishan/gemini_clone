import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { Context } from '../../context/Context'
import './Sidebar.css'

const Sidebar = () => {

    const [extend, setExtend] = useState(false)
    const { onSent, prevPrompts, setRecentPrompt,newChat } = useContext(Context)

    const loadPrompt = async (prompt) =>{
        setRecentPrompt(prompt)
        await onSent(prompt)
    }
    return (
        <div className='sidebar h-screen inline-flex flex-col justify-between bg-gray-200 px-[15px] py-[25px]'>
            <div className='top'>
                <img onClick={() => setExtend(prev => !prev)} className='w-[25px] block ml-2.5 cursor-pointer' src={assets.menu_icon} alt="" />
                <div onClick={()=>newChat()} className='new-chat  bg-[#d0d4da] mt-[50px] inline-flex items-center gap-2 px-[15px] py-2.5 transition-all duration-500 ease-in-out hover:bg-[#afb2b6] active:scale-110 font-normql text-gray-500 rounded-3xl cursor-pointer'>
                    <img className='w-4' src={assets.plus_icon} alt="" />
                    {extend ? <p>New chat</p> : null}
                </div>
                {extend?
                    <div className='recent mt-[30px] flex flex-col'>
                        <p className='recent-title font-medium ml-2'>Recent</p>
                        {prevPrompts.map((item, index) => {
                            return (
                                <div onClick={()=>loadPrompt(item)} className="recent-entry active:scale-105 transition-all duration-500 ease-in-out hover:bg-[#d0d4da] mt-3 w-45 inline-flex items-center gap-1 px-[15px] py-2.5 font-normql text-gray-500 rounded-3xl cursor-pointer">
                                    <img className='w-5' src={assets.message_icon} alt="" />
                                    <p>{item.slice(0,18)}...</p>
                                </div>
                            )
                        })}
                    </div>
                    : null}
            </div>
            <div className='bottom flex flex-col gap-0.5 '>
                <div className='bottom-item items-center active:scale-105 p-2.5 rounded-3xl transition-all duration-200 ease-in-out hover:bg-[#d0d4da] inline-flex gap-4 cursor-pointer'>
                    <img className='w-7 ' src={assets.question_icon} alt="" />
                    {extend ? <p className='pr-15'>Help</p> : null}
                </div>
                <div className='bottom-item items-center active:scale-105 p-2.5 rounded-3xl transition-all duration-200 ease-in-out hover:bg-[#d0d4da] inline-flex gap-4 cursor-pointer'>
                    <img className='w-7' src={assets.history_icon} alt="" />
                    {extend ? <p className='pr-15'>Activity</p> : null}
                </div>
                <div className='bottom-item items-center active:scale-105 p-2.5 rounded-3xl transition-all duration-200 ease-in-out hover:bg-[#d0d4da] inline-flex gap-4 cursor-pointer'>
                    <img className='w-7' src={assets.setting_icon} alt="" />
                    {extend ? <p className='pr-15'>Setting</p> : null}
                </div>
            </div>
        </div>
    )
}

export default Sidebar
