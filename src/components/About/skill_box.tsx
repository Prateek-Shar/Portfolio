import code from "/Images/coding.png"
import pallete from "/Images/pallete.png"
import rocket from "/Images/rocket.png"

const Skill_box = () => {

    return (
        <div className="flex justify-center items-center my-10">

            <div className="xl:w-[80%] flex xl:flex-row mm:flex-col justify-evenly items-center">

                <div className="xl:w-[25%] mm:w-[90%] flex flex-col items-center xl:my-2 bg-[#e0e5eb] shadow-2xl rounded-4xl">
                    <div className="flex w-fit bg-[#132135] rounded-full mt-4">
                        <img src={code} className="w-20 p-4"/>  
                    </div>

                    <p className="font-Poppins p-2 mt-2 text-[#0a0f1f]">Coding Wizard 🧙‍♂️</p>

                    <p className="font-Poppins text-[#5c626c] text-center p-5">I speak fluent React, TypeScript, and Node.js! Plus I'm learning alien languages (aka new frameworks) daily! 👽</p> 
                </div>


                
                <div className="xl:w-[25%] mm:w-[90%] flex flex-col items-center xl:mt-0 bg-[#e0e5eb] shadow-2xl rounded-4xl p-1 xl:my-0 mm:my-6">
                    <div className="flex w-fit bg-[#132135] rounded-full mt-4">
                        <img src={pallete} className="w-20 p-4" />
                    </div>

                    <p className="font-Poppins p-2 mt-2 text-[#0a0f1f]">Design Magician 🎨</p>

                    <p className="font-Poppins text-[#5c626c] text-center p-5">Turning boring interfaces into eye-candy that users actually want to click! ✨</p> 
                </div>




                <div className="xl:w-[25%] mm:w-[90%] flex flex-col items-center bg-[#e0e5eb] shadow-2xl rounded-4xl p-1">
                    <div className="flex w-fit bg-[#132135] rounded-full mt-4">
                        <img src={rocket} className="w-20 p-4" />
                    </div>

                    <p className="font-Poppins p-2 mt-2 text-[#0a0f1f]">Speed Demon🏎️</p>

                    <p className="font-Poppins text-[#5c626c] text-center p-5">Building lightning-fast apps that load faster than you can say 'performance optimization'! ⚡ Zoom zoom! 🚀</p>
                </div>


            </div>

        </div>
    );
}

export default Skill_box;