import { useState } from "react";
import next from "/Images/next.png";
import react from "/Images/react.png"
import typescript from "/Images/typescript.png"
import exp from "/Images/express.png";
import node from "/Images/NodeJS.png";
import mongo from "/Images/mongo.png";
import tailwind from "/Images/Tailwind_CSS.png"
import github from "/Images/github.png"
import eyes from "/Images/eyes.png"
import dashboard from "/Images/dashboard_cover.jpg"
import game from "/Images/game.png";
import CSharp from "/Images/CSharp.png";
import Unity from "/Images/unity.png"
import dashboard_icon from "/Images/dashboard.png"
import space_game_icon from "/Images/space_game.png";
import demo from "/Images/demo.png";
import recipe from "/Images/recipe_bg.png";
import recipe_icon from "/Images/recipe_icon.png";
import redis from "/Images/redis.png";


const Project_box = () => {

    const Navigate_Dashboard_Demo = () => {
        window.open("https://insightboard.vercel.app/" , "_blank")
    }
    
    const Navigate_Dashboard_code = () => {
        window.open("https://github.com/stars/Prateek-Shar/lists/dashboard" , "_blank")
    }

    const Navigate_Space_project = () => {
        window.open("https://github.com/Prateek-Shar/Space_Shooter" , "_blank")
    }

    const Navigate_Recipe_Demo = () => {
        window.open("https://recipe-tales.vercel.app" , "_blank")
    }
    
    const Navigate_Recipe_Tales_Code = () => {
        window.open("https://github.com/Prateek-Shar/Recipe-Tales" , "_blank")
    }


    const [moreBt1 , setMoreBt1] = useState(true)
    const [moreBt2 , setMoreBt2] = useState(true)
    const [moreBt3 , setMoreBt3] = useState(true)

    const [projectPara1 , setProjectPara1] = useState(false)
    const [projectPara2 , setProjectPara2] = useState(false)
    const [projectPara3 , setProjectPara3] = useState(false)

    const [spaceGameIcon , setSpaceGameIcon] = useState(false)
    const [dashboardIcon , setDashboardIcon] = useState(false)
    const [expenseIcon , setExpenseIcon] = useState(false)


    const handleClickToAnimateBox1 = () => {
        setExpenseIcon(true)
    }

    const disableAnimateBox1 = () => {
        setExpenseIcon(false)
    }


    const handleClickToAnimateBox2 = () => {
        setDashboardIcon(true)
    }

    const disableAnimateBox2 = () => {
        setDashboardIcon(false)
    }


    const handleClickToAnimateBox3 = () => {
        setSpaceGameIcon(true)
    }

    const disableAnimateBox3 = () => {
        setSpaceGameIcon(false)
    }

    
    const extendPara1 = () => {

        setProjectPara1(true)

        setMoreBt1(false)
    }   

    const extendPara2 = () =>{

        setProjectPara2(true)

        setMoreBt2(false)
    }

    const extendPara3 = () => {

        setProjectPara3(true)

        setMoreBt3(false)
    }

    
    
    return (

        <div className="2xl:w-[80%] xl:w-[80%] xl:flex xl:flex-row xl:justify-between ml:flex-col ml:w-full ml:items-center ml:justify-center ml:flex mm:w-full mm:flex mm:flex-col mm:justify-center mm:items-center">
            
            {/* Project 1 */}
            <div className="xl:w-[28%] shadow-md rounded-3xl bg-[#e0e4eb] my-4 mm:w-[85%] relative hover:shadow-md hover:shadow-gray-500 flex flex-col items-center" onMouseEnter={handleClickToAnimateBox2} onMouseLeave={disableAnimateBox2}>
                
                {dashboardIcon && (
                    <img src={dashboard_icon} className="w-6 absolute right-3 top-3 animate-expense" />
                )}
       
                <p className="xl:text-5xl font-Poet text-[#0c1931] mm:text-3xl top-2 left-0 absolute -translate-x-5">01</p>
                    
                <img src={dashboard}  className="w-50 rounded-[5px] mt-10"/>

                <p className="pl-2 pt-2 pb-2 self-start font-Poppins font-bold text-[#0c1931] mt-10">Insight Board ✨</p>

                <div className="flex flex-col">
                    <p className="font-Poppins px-2 text-[#282c31]">Designed and built a modern financial dashboard to track and visualize key income , customer and products data.<br/></p>
                    
                    {moreBt2 && (
                        <span className="text-[#343a40] hover:cursor-pointer font-Poppins px-2" onClick={extendPara2}>More...</span>
                    )}
                    
                    {projectPara2 && (
                        <p className="font-Poppins px-2 mt-1 text-[#282c31]">
                        Users can toggle between daily, monthly, and yearly views effortlessly.
                        Visual insights are presented through dynamic charts 🎉</p>
                    )}
                </div>

                <div className="w-full flex-col">
                    <div className="flex justify-evenly items-center ml:mt-8 mm:mt-8">

                        <div className="w-fit flex items-center bg-[#e9ecef] shadow-2xs rounded-3xl px-2 py-2">
                            <p className="font-Poppins xl:text-[13px] mm:text-[10px]">React</p>

                            <img src={react} className="w-4 ml-2" />
                        </div>

                        <div className="w-fit flex items-center bg-[#e9ecef] shadow-2xs rounded-4xl px-2 py-2">
                            <p className="font-Poppins xl:text-[12px] mm:text-[10px]">TypeScript</p>

                            <img src={typescript} className="w-4 ml-2"/>
                        </div>

                        <div className="w-fit flex items-center bg-[#e9ecef] shadow-2xs rounded-4xl px-2 py-2">
                            <p className="font-Poppins xl:text-[13px] mm:text-[10px]">Express</p>

                            <img src={exp} className="w-5 ml-1" />
                        </div>

                    </div>


                    <div className="w-full flex justify-evenly my-2">
                        
                        <div className="w-fit flex items-center bg-[#e9ecef] shadow-2xs rounded-4xl px-2 py-2">
                            <p className="font-Poppins xl:text-[12px] mm:text-[10px]">Node JS</p>

                            <img src={node} className="w-5 ml-2" />
                        </div> 

                        <div className="w-fit flex items-center bg-[#e9ecef] shadow-2xs rounded-4xl px-2 py-2">
                            <p className="font-Poppins xl:text-[12px] mm:text-[10px] ">MongoDB</p>

                            <img src={mongo} className="w-5 ml-1" />
                        </div>

                        <div className="w-fit flex items-center bg-[#e9ecef] shadow-2xs p-1 rounded-4xl">
                            <p className="font-Poppins xl:text-[12px] mm:text-[10px]">Tailwind Css</p>

                            <img src={tailwind} className="w-5 ml-2"/>
                        </div>

                    </div>

                    <div className="w-full flex justify-center items-center">
                        <div className="w-fit flex items-center bg-[#e9ecef] rounded-2xl px-2 py-2 shadow-2xs">
                            <p className="font-Poppins xl:text-[12px] mm:text-[10px]">Redis</p>

                            <img src={redis} className="w-4 ml-2" />
                        </div>
                    </div>

                </div>

                <div className="w-full flex justify-evenly xl:mt-13 mm:mt-5">

                    <div className="w-fit flex justify-evenly items-center border-2 border-[#e5e7eb] bg-[#e9ecef] px-3 py-2 rounded-2xl xl:mt-0 mm:mt-10 mb-3">
                        <button className="flex justify-center items-center" onClick={Navigate_Dashboard_Demo}>
                            <img src={demo} className="object-contain w-5" />
                            <p className="font-Poppins xl:text-[14px] mm:text-[9px] hover:to-default mx-2">Live</p>
                        </button>

                        <hr className="border-2 bg-[#0c1931] rounded-full w-[2px] h-4 mx-2" />

                        <button className="flex justify-center items-center" onClick={Navigate_Dashboard_code}>
                            <p className="font-Poppins xl:text-[14px] mm:text-[9px] hover:to-default mx-2">Source Code</p>
                            <img src={github} className="w-5" />
                        </button>
                    </div>

                </div>

                {/* <div className="w-full flex justify-center items-center mt-2 mb-2">
                    <div className="2xl:w-[55%] xl:w-[70%] mm:w-[60%] flex mm:ml-8 ml:ml-12 xl:ml-18 2xl:ml-15">
                        <div className="2xl:w-[2.5%] xl:w-[2.5%] mm:w-[3%] ml:w-[2.5%] flex justify-center items-center animate-pulse">
                            <div className="w-full h-[6px] bg-red-600 rounded-full" />
                        </div>

                        <div className="w-[90%] flex items-center pl-2">
                            <p className="text-[12px] font-Poppins">Please Open on Laptop</p>
                        </div>
                    </div>
                </div> */}

            </div>


            {/* Project 2 */}
            <div className=" bg-[#e0e4eb] flex flex-col items-center relative xl:w-[28%] 2xl:w-[30%] shadow-md rounded-3xl mt-4 mb-4 ml:w-[85%] mm:w-[85%] 2xl:mt-10 hover:shadow-md hover:shadow-gray-500" onMouseEnter={handleClickToAnimateBox1} onMouseLeave={disableAnimateBox1}>

                {expenseIcon && (
                    <div className="w-[7%] absolute right-3 top-3 animate-expense">
                        <img src={recipe_icon} />
                    </div>
                )}

                <p className="xl:text-5xl self-start font-Poet -translate-x-5 text-[#0c1931] mm:text-3xl">02</p>

                <img src={recipe}  className="w-80 rounded-[5px] mt-7"/>

                <p className="px-2 self-start font-Poppins font-bold text-[#0c1931] mt-8">Recipe Tales! ✨</p>

                <div className="flex flex-col mt-4">
                    <p className="font-Poppins px-2 text-[#282c31]">A recipe website that allows users to browse and explore different dishes.<br/></p>

                    {moreBt1 && (
                        <span onClick={extendPara1} className="hover:cursor-pointer font-Poppins px-2 text-[#343a40]">More ...</span>
                    )} 
                    
                    {projectPara1 && (
                        <p className="font-Poppins px-2 text-gray-700 mt-2"> Each recipe includes basic details like ingredients and step-by-step instructions. The focus of the project is on an easy-to-use layout, smooth navigation, and a pleasant browsing experience.</p>
                    )}
                </div>


                <div className="w-fit flex justify-center items-center bg-[#e9ecef] shadow-2xs xl:mt-15 mm:mt-10 ml:mt-12 rounded-full px-3 py-2">
                    <p className="font-Poppins mm:text-[14px] text-[#282c31] xl:text-[15px]">Next JS</p>
                    <img src={next} className="w-4 ml-2"/>
                </div>


                
                <div className="w-fit justify-evenly items-center border-2 border-[#e5e7eb] bg-[#e9ecef] shadow-2xl rounded-[10px] flex hover:cursor-pointer p-2 xl:mt-8 mm:mt-12 mb-4">
                    <button className="w-fit flex justify-center items-center" onClick={Navigate_Recipe_Demo}>
                        <img src={demo} className="w-5" />
                        <p className="font-Poppins xl:text-[12px] mm:text-[9px] mx-3 hover:to-default">Live</p>
                    </button>

                    <hr className="w-1 border-0 bg-[#0c1931] h-4 rounded-full" />

                    <button className="w-fit flex justify-center items-center" onClick={Navigate_Recipe_Tales_Code}>
                        <p className="font-Poppins xl:text-[12px] mm:text-[9px] hover:to-default mx-3">Source Code</p>
                        <img src={github} className="w-5" />
                    </button>
                </div>


                {/* <div className="w-full flex justify-center items-center my-2">
                    <div className="2xl:w-[55%] xl:w-[70%] flex xl:ml-20 mm:w-[60%] mm:ml-8 ml:ml-12 2xl:ml-15">
                        <div className="xl:w-[2.5%] 2xl:w-[3%] mm:w-[3%] ml:w-[2.5%] flex justify-center items-center animate-pulse">
                            <div className="w-full h-[6px] bg-red-600 rounded-full" />
                        </div>

                        <div className="w-[90%] flex items-center pl-2">
                            <p className="text-[12px] font-Poppins">Please Open on Laptop</p>
                        </div>
                    </div>
                </div> */}


            </div>



            {/* Project 3 */}
            <div className="xl:w-[28%] flex flex-col items-center bg-[#e0e4eb] shadow-md rounded-3xl mm:w-[85%] relative hover:shadow-md hover:shadow-gray-500" onMouseEnter={handleClickToAnimateBox3} onMouseLeave={disableAnimateBox3}>

                {spaceGameIcon && (
                    <div className="w-[7%] absolute right-3 top-3 animate-expense">
                        <img src={space_game_icon} />   
                    </div>
                )}

                <p className="xl:text-5xl self-start font-Poet items-start text-[#0c1931] mm:text-3xl absolute top-1 -translate-x-4">03</p>

                <img src={game} className="w-70 rounded-[5px] mt-18"/>

                <p className="font-Poppins font-bold text-[#0c1931] mt-12 self-start pl-2"> Space Shooter ✨</p>

                <div className="w-fit">
                    <p className="font-Poppins px-2 mt-3 text-[#282c31]">A fast-paced 2D space shooter game with simple controls and dynamic enemy waves.<br/></p>
                    
                    {moreBt3 && (
                    <span className="text-[#343a40] hover:cursor-pointer font-Poppins pl-2" onClick={extendPara3}>More...</span>
                    )}
                    
                    {projectPara3 && (
                    <p className="font-Poppins px-2 text-[#282c31] mt-2">
                    Players navigate a spaceship, and shoot down enemies to earn points.
                    The game features power-ups, and a lives system to maintain balanced difficulty.
                    Smooth animations, sound effects, and UI elements enhance the gameplay experience..🎉</p>
                    )}
                </div>

                <div className="w-full flex justify-evenly items-center mt-4">
                    <div className="w-fit flex items-center bg-[#e9ecef] shadow-2xs my-2 rounded-4xl px-2 py-2">
                        <p className="font-Poppins xl:text-[14px] mm:text-[11px] ">C#</p>
                        <img src={CSharp} className="w-5 ml-2"/>
                    </div>

                    <div className="w-fit flex items-center bg-[#e9ecef] shadow-2xs my-2 rounded-4xl px-2 py-2">
                        <p className="font-Poppins xl:text-[14px] mm:text-[12px]">Unity Engine</p>
                        <img src={Unity} className="w-6 ml-2"/>
                    </div>
                </div>

                
                <button className="w-fit border-2 border-[#e5e7eb] bg-[#e9ecef] shadow-2xl rounded-[10px] flex items-center hover:cursor-pointer py-2 mt-10" onClick={Navigate_Space_project}>
                    <img src={github} className="w-5 mx-3" />

                    <p className="font-Poppins xl:text-[14px] mm:text-[11px]">See Code</p>

                    <img src={eyes} className="w-5 mx-3" />
                </button>

                <div className="w-full flex justify-center items-center my-2">
                    <div className="w-1.5 h-[5px] bg-red-600 rounded-full animate-pulse" />
                    <p className="text-[12px] font-Poppins mx-2">Not Executable</p>
                </div>

            </div>

        </div>
    )
}

export default Project_box