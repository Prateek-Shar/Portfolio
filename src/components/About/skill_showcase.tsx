import react from "/Images/react.png";
import typescript from "/Images/typescript.png"
import nodejs from "/Images/NodeJS.png"
import python from "/Images/python.png";
import git from "/Images/git.png"
import mongo from "/Images/mongo.png"
import exp from "/Images/express.png"
import CSharp from "/Images/CSharp.png"
import project_built from "/Images/project_built.png"
import clock from "/Images/clock.png"
import smile from "/Images/smile.png"
import tea from "/Images/tea.png"
import next from "/Images/next.png" 
import unity from "/Images/unity.png";
import html from "/Images/html.png"
import js from "/Images/js.png"
import redis from "/Images/redis.png";


const Skill_showcase = () => {
    
    return (
        <div className="xl:w-[70%] mm:w-[90%] flex flex-col items-center mb-20 xl:mt-10 mm:mt-20 bg-[#e0e4eb] shadow-2xl rounded-4xl">
            
            <h2 className="xl:text-3xl font-bold font-Poppins text-[#0c1931] mm:text-[16px] mt-6">Let's Create Something Amazing! 🎨✨</h2>

            <p className="font-Poppins text-[#282c31] text-center xl:text-[15px] mm:text-[13px] mt-5">I believe the best projects happen when talented people get together and have fun! <br/>Want to build something that'll make users go "WOW!"? Let's do it! 🚀</p>

            <div className="w-full flex flex-col items-center mt-10">
                <div className="w-[80%] flex justify-evenly xl:flex mm:hidden">

                    <div className="w-fit bg-[#e9ecef] flex items-center rounded-[10px] shadow-2xs px-3 py-1.5">
                        <p className="font-Poppins">React</p> 

                        <img src={react} className="w-5 ml-2"/>
                    </div>

                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex items-center shadow-2xs px-3 py-1.5">
                        <p className="font-Poppins">TypeScript</p>

                        <img src={typescript} className="w-5 ml-2"/>
                    </div>

                    <div className="w-fit bg-[#e9ecef] flex items-center rounded-[10px] shadow-2xs px-3 py-1.5">
                        <p className="font-Poppins">NodeJS</p>

                        <img src={nodejs} className="w-5 p-0.5 ml-2"/>
                    </div>

                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex shadow-2xs px-3 py-1.5">
                        <p className="font-Poppins">Python</p>

                        <img src={python} className="w-6 p-0.5 ml-2"/>
                    </div>

                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex shadow-2xs px-3 py-1.5">
                        <p className="font-Poppins">Git</p>

                        <img src={git} className="w-6 p-0.5 ml-2"/>
                    </div>

                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex items-center shadow-2xs px-3 py-1.5">
                        <p className="font-Poppins">Express</p>

                        <img src={exp} className="w-6 p-0.5 ml-2"/>
                    </div>

                </div>

                <div className="w-[80%] flex justify-evenly items-center xl:flex mm:hidden mt-4 mb-2">

                    <div className="w-fit bg-[#e9ecef] flex items-center rounded-[10px] shadow-2xs px-3 py-1.5">
                        <p className="font-Poppins">HTML</p> 

                        <img src={html} className="w-6 p-0.5 ml-2"/>
                    </div>

                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex items-center shadow-2xs px-3 py-1">
                        <p className="font-Poppins text-[#282c31] xl:text-[16px] mm:text-[14px]">MongoDB</p>

                        <img src={mongo} className="w-8 ml-1"/>
                    </div>  

                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex items-center shadow-2xs px-3 py-2">
                        <p className="font-Poppins text-[#282c31] xl:text-[16px] mm:text-[14px]">Javascript</p>
                            
                        <img src={js} className="w-5 ml-2" />
                    </div>

                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex items-center shadow-2xs px-3 py-2">
                        <p className="font-Poppins text-[#282c31] xl:text-[16px] mm:text-[14px]">C#</p>
                        
                        <img src={CSharp} className="w-6 ml-2" />
                    </div>

                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex items-center shadow-2xs px-3 py-2">
                        <p className="font-Poppins text-[#282c31] xl:text-[16px] mm:text-[14px]">Next JS</p>

                        <img src={next} className="w-5 ml-2"/>
                    </div>

                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex shadow-2xs px-3 py-2">
                        <p className="font-Poppins mm:text-[14px] text-[#282c31] xl:text-[16px]">Unity</p>

                        <img src={unity} className="w-10 ml-2"/>
                    </div>  
                </div>

                <div className="w-[80%] flex justify-evenly xl:flex mm:hidden mt-4 mb-2">
                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex items-center shadow-2xs px-3 py-2">
                        <p className="font-Poppins mm:text-[14px] text-[#282c31] xl:text-[16px]">Redis</p>

                        <img src={redis} className="w-6 ml-2"/>
                    </div>  
                </div>


                {/* Responsive Design */}
                <div className="w-full mm:flex justify-evenly items-center xl:hidden"> 
                    <div className="flex items-center bg-[#e9ecef] rounded-[10px] px-2 py-2">
                        <p className="font-Poppins text-[14px] text-[#282c31]">React</p>

                        <img src={react} className="w-4 ml-2"/>
                    </div>

                    <div className="flex items-center bg-[#e9ecef] rounded-[10px] px-2 py-2">
                        <p className="font-Poppins text-[14px] text-[#282c31]">TypeScript</p>

                        <img src={typescript} className="w-4 ml-2"/>
                    </div>
                </div>

                <div className="w-full xl:hidden mm:flex items-center justify-evenly my-2">
                    <div className="w-fit bg-[#e9ecef] flex rounded-[10px] px-2 py-2">
                        <p className="font-Poppins text-[14px] text-[#282c31]">NodeJS</p>

                        <img src={nodejs} className="w-5 ml-2"/>
                    </div>

                    <div className="w-fit flex items-center bg-[#e9ecef] rounded-[10px] px-2 py-2">
                        <p className="font-Poppins text-[14px] text-[#282c31]">Python</p>
                        
                        <img src={python} className="w-5 ml-2"/>
                    </div>
                </div>

                <div className="w-full mm:flex items-center justify-evenly xl:hidden">
                    <div className="w-fit flex items-center bg-[#e9ecef] rounded-[10px] px-2 py-2">
                        <p className="font-Poppins text-[#282c31] text-[14px]">Git</p>

                        <img src={git} className="w-5 ml-2"/>
                    </div>

                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex items-center px-2 py-2">
                        <p className="font-Poppins text-[14px] text-[#282c31]">Express</p>

                        <img src={exp} className="w-5 ml-2"/>
                    </div>
                </div>

                <div className="w-full mm:flex justify-evenly xl:hidden my-2">
                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex items-center px-2 py-2">
                        <p className="font-Poppins text-[14px] text-[#282c31]">MongoDB</p>

                        <img src={mongo} className="w-6 ml-2"/>
                    </div>

                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex items-center px-2 py-2r">
                        <p className="font-Poppins text-[14px] text-[#282c31]">C#</p>

                        <img src={CSharp} className="w-5 ml-2"/>
                    </div>
                </div>

                <div className="w-full mm:flex justify-evenly xl:hidden">
                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex items-center px-2 py-2">
                        <p className="font-Poppins text-[#282c31] text-[14px]">Next JS</p>

                        <img src={next} className="w-5 ml-2"/>
                    </div>

                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex items-center px-2 py-2">
                        <p className="font-Poppins text-[14px] text-[#282c31]">Unity</p>

                        <img src={unity} className="w-6 ml-2"/>
                    </div>
                </div>


                <div className="w-full mm:flex justify-evenly xl:hidden mt-2">
                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex items-center px-2 py-2">
                        <p className="font-Poppins text-[14px] text-[#282c31]">HTML</p>

                        <img src={html} className="w-5 ml-1"/>
                    </div>

                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex items-center px-2 py-2">
                        <p className="font-Poppins text-[14px] text-[#282c31]">Javascript</p>

                        <img src={js} className="w-4 ml-2"/>
                    </div>
                </div>

                <div className="w-full mm:flex justify-evenly xl:hidden mt-4">
                    <div className="w-fit bg-[#e9ecef] rounded-[10px] flex items-center px-2 py-2">
                        <p className="font-Poppins text-[14px] text-[#282c31]">Redis</p>
   
                        <img src={redis} className="w-5 ml-2"/>
                    </div>
                </div>

            </div>


            <div className="w-full flex xl:flex-row mm:flex-col items-center justify-evenly my-10">

                <div className="w-fit flex flex-col items-center">
                    <img src={project_built} className="w-9" />

                    <p className="font-Poppins font-bold text-[#0c1931] text-4xl p-2">5</p>

                    <p className="font-Poppins text-[20px] text-[#282c31]">Projects Built</p> 

                    <p className="font-Poppins opacity-70 text-[13px] text-[#282c31]">and Counting</p>
                </div>

                <div className="w-fit flex flex-col items-center xl:my-0 mm:my-8">
                    <img src={clock} className="w-9" />

                    <p className="font-Poppins font-bold text-[#0c1931] text-4xl p-2">1+</p>

                    <p className="font-Poppins text-[20px] text-[#282c31]">Years Of Fun</p>

                    <p className="font-Poppins opacity-70 text-[13px] text-[#282c31]">Still loving it</p>
                </div>

                <div className="w-fit flex flex-col items-center">
                    <img src={smile} className="w-9" />

                    <p className="font-Poppins font-bold text-[#0c1931] text-4xl p-2">80%</p>

                    <p className="font-Poppins text-[20px] text-[#282c31]">Smile Rate</p> 

                    <p className="font-Poppins opacity-70 text-[13px] text-[#282c31]">Never settle for less</p>
                </div>


                <div className="w-fit flex flex-col items-center xl:my-0 mm:my-8">
                    <img src={tea} className="w-9" />

                    <p className="font-Poppins font-bold text-[#0c1931] text-4xl p-2">∞</p>
                    
                    <p className="font-Poppins xl:text-[18px] 2xl:text-[20px] text-[#282c31]">Tea Consumed</p>

                    <p className="font-Poppins opacity-70 text-[13px] text-[#282c31]">Fuel for code!</p>
                </div>

            </div>

        </div>

    )
}

export default Skill_showcase;