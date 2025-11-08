import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { Context } from '../../context/Context'
import './Main.css'

const Main = () => {

    const { onSent, recentPrompt, showResult, loading, resultData, setInput, input } = useContext(Context)

    return (
        <div className=' min-h-screen w-full relative'>
            <div className="nav p-5 flex items-center justify-between text-[#585858]">
                <p className='text-xl'>Gemini</p>
                <img className='rounded-full w-12' src={assets.user_icon} alt="" />
            </div>
            <div className="main-container max-w-[900px] max-h-screen m-auto">
                {!showResult
                    ? <>
                        <div className="greet p-5 mt-[50px] mb-[50px] text-[#c4c7c5] font-bold text-5xl">
                            <p><span className='bg-[linear-gradient(16deg,#4b90ff,#ff5546)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]'>Hello, Dev.</span></p>
                            <p>How can I help you today</p>
                        </div>
                        <div className="cards grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-10 p-5 ">
                            <div className="card hover:bg-[#dfe4ea] transition-colors duration-300 h-[150px] p-3.5 bg-[#f0f4f9] rounded-2xl cursor-pointer relative">
                                <p className='text-[#585858] '>Suggest beautiful places to see on an upcoming road trip</p>
                                <img className='w-9 p-1.5 absolute rounded-3xl bottom-2.5 right-2.5' src={assets.compass_icon} alt="" />
                            </div>
                            <div className="card hover:bg-[#dfe4ea] transition-colors duration-300 h-[150px] p-3.5 bg-[#f0f4f9] rounded-2xl cursor-pointer relative">
                                <p className='text-[#585858]'>Brifly summarize this concept: urban planning</p>
                                <img className='w-9 p-1.5 absolute rounded-3xl bottom-2.5 right-2.5' src={assets.bulb_icon} alt="" />
                            </div>
                            <div className="card hover:bg-[#dfe4ea] transition-colors duration-300 h-[150px] p-3.5 bg-[#f0f4f9] rounded-2xl cursor-pointer relative">
                                <p className='text-[#585858]'>Brainstorm team bonding activities for our work retreat</p>
                                <img className='w-9 p-1.5 absolute rounded-3xl bottom-2.5 right-2.5' src={assets.message_icon} alt="" />
                            </div>
                            <div className="card hover:bg-[#dfe4ea] transition-colors duration-300 h-[150px] p-3.5 bg-[#f0f4f9] rounded-2xl cursor-pointer relative">
                                <p className='text-[#585858]'>Improve the readability of the following code</p>
                                <img className='w-9 p-1.5 absolute rounded-3xl bottom-2.5 right-2.5' src={assets.code_icon} alt="" />
                            </div>
                        </div>
                    </> : <div className='result max-h-[70vh] overflow-y-scroll flex flex-col p-5 gap-5'>
                        <div className="result-title flex items-center gap-5">
                            <img className='rounded-full w-12' src={assets.user_icon} alt="" />
                            <p>{recentPrompt}</p>
                        </div>
                        <div className="result-data flex items-start">
                            <img className='w-12' src={assets.gemini_icon} alt="" />
                            {loading
                            ?<div className='loader w-full flex flex-col gap-2.5'>
                                <hr className='rounded-sm border-none bg-[#f6f7f8] bg-gradient-to-r from-[#9ed7ff] via-[#ffffff] to-[#9ed7ff] bg-size-[800px_50px] h-5' />
                                <hr className='rounded-sm border-none bg-[#f6f7f8] bg-gradient-to-r from-[#9ed7ff] via-[#ffffff] to-[#9ed7ff] bg-size-[800px_50px] h-5' />
                                <hr className='rounded-sm border-none bg-[#f6f7f8] bg-gradient-to-r from-[#9ed7ff] via-[#ffffff] to-[#9ed7ff] bg-size-[800px_50px] h-5' />
                            </div>:
                            <p dangerouslySetInnerHTML={{__html:resultData}}></p>
                            }
                        </div>
                    </div>
                }
                <div className="main-bottom p-5 absolute bottom-10 w-full max-w-[900px] m-auto">
                    <div className="search-box items-center justify-between w-full px-5 py-3 flex bg-[#f0f4f9] rounded-4xl cursor-pointer">
                        <input onChange={(e) => setInput(e.target.value)} value={input} className='w-full bg-transparent border-0 outline-0 p-2' type="text" placeholder='Enter a prompt here' />
                        <div className='flex gap-3'>
                            <img className='w-5 h-5' src={assets.gallery_icon} alt="" />
                            <img className='w-5 h-5' src={assets.mic_icon} alt="" />
                            {input?<img onClick={() => onSent()} className='w-5 h-5' src={assets.send_icon} alt="" />:null}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Main
