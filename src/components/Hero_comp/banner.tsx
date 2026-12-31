import star from "/Images/star.png"
import wave from "/Images/wave.png"
import pallete from "/Images/pallete.png"
import startup from "/Images/startup.png"
import { useEffect, useRef } from "react"
import herbal from "/Images/tea-banner.png"
import arr_down from "/Images/arr_down.png";
import gsap from "gsap"


const Banner = () => {

    const move_down_icon = useRef<HTMLImageElement>(null);

    const ScrollContent = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.fromTo(ScrollContent.current , {
            y : 1
        } , {
            y : 5,
            duration : 2,
            repeat : -1,
            yoyo : true,
            easeReverse : true
        })
    })




    return (

        <div className="flex flex-col relative min-h-screen bg-[#e0e4eb] overflow-hidden">

            <img src={star} className="absolute top-15 left-10 w-8 xl:flex mm:hidden"/>
            
            <img src={startup} className="w-8 absolute bottom-30 left-10 xl:flex mm:hidden"/> 
            
            <div className="xl:w-[35%] mm:w-[80%] flex xl:justify-end mm:justify-center items-center xl:mt-35 mm:mt-15">
                <div className="w-fit flex items-center">
                    <img src={herbal} className="xl:w-6 mm:w-5"/>
                    <p className="font-Poet text-[#737396] text-[15px] mm:text-[12px] ml-1">~ Currently Thinking Ideas ~</p>
                </div>
            </div>

            <div className="xl:w-[51.3%] mm:w-[94%] flex items-center xl:justify-end mt-10 mm:justify-center">
                <div className="flex items-center mm:justify-center mm:items-center">
                    <p className="font-Mogra p-2 ml:p-0.5 mm:p-0.5 mm:text-[25px] xl:text-5xl mm:pl-2 text-[#2c2626]">Hey ,</p>

                    <span className="font-Mogra ml:text-[26px] xl:text-5xl mm:text-[23px] text-[#2c2626] ml:p-1 p-4 xl:p-0 mm:p-0">I'm Prateek !</span>

                    <img src={wave} className="animate-hand xl:w-10 mm:w-6 xl:mb-5 mm:mb-3 ml-4"/>  
                </div>
            </div> 

            <div className="xl:w-[62.8%] mm:w-[76%] flex justify-end items-center mm:justify-center xl:mt-4">
                <div className="relative my-2">
                    <div className="absolute inset-0 -translate-x-1.5 -translate-y-1.5 border-2 border-blue-700" />
                    <p className="relative border border-blue-400 p-2 font-Poet text-[#2c2626] mm:text-[14px] xl:text-[24px]">
                        Full Stack Developer
                    </p>
                </div>
            </div>

            <div className="xl:w-[57.8%] mm:w-[80%] flex xl:justify-end mt-10 mm:justify-center xl:ml-0 mm:ml-17">
                <p className="font-Mogra xl:text-[20px] text-[#50504e] mm:text-[16px]">I sketch ideas, code dreams, and create digital magic✨</p>
            </div>

            <div className="xl:w-[64.6%] mm:w-[70%] flex xl:justify-end ml:justify-center ml:items-center m:justify-center mm:mt-7 mm:ml-17 xl:ml-0">
                <p className="font-Mogra text-[16px] text-[#50504e]">
                    Passionate about turning napkin sketches into beautiful, functional web experiences.<br />
                    Let's build something awesome together!
                </p>
            </div>

            <div className="2xl:max-ll:flex 2xl:max-ll:ml-3 2xl:w-[35.5%] xl:w-[37%] xl:hidden xl:flex-row-reverse xl:justify-normal mt-22 xl:mt-20 ml:w-[50%] ml:hidden mm:hidden ml:justify-center ml:items-center mm:w-[60%] mm:justify-center mm:mt-15">
                <div className="xl:w-[30%] relative ml:w-[65%] mm:w-[65%]">
                    <div className="bg-blue-500 m-2 mm:p-3.5 xl:p-5.5"/>
                    <div className="w-[90%] p-2 xl:p-2 mm:p-1 bg-white absolute top-0 left-1 border-2 border-blue-500 flex justify-center hover:bg-blue-200">
                        <p className="font-Poet text-[#2c2626] mm:text-[15px] xl:text-[18px] hover:cursor-default">Testimonials</p>
                    </div>
                </div>
            </div>

            
            <img src={pallete} className="p-2 absolute w-10 top-80 xl:right-10 mm:hidden xl:flex"/>

            <div className="w-full mm:flex mm:mt-23 xl:flex xl:mt-17" />

            <div className="xl:mt-40 xl:w-[33.7%] flex items-center xl:justify-end xl:mb-5 ml:justify-center mm:w-[76%] mm:justify-center" ref={ScrollContent}>
                <p className="font-Poet text-[#737373] text-[13px] mm:text-[12px]">Scroll For More Content</p> 
                <img src={arr_down} className="w-5 animate-bounce ml-2" ref={move_down_icon} />
            </div>

        </div>

    )
}




export default Banner;