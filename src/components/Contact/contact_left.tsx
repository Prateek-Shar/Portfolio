import message from "/Images/message.png";
import email from "/Images/email.png"
import call from "/Images/telephone_2.png"
import pin from "/Images/pin.png"
import tea from "/Images/tea.png"
import graph from "/Images/graph.png"
import infinity from "/Images/infinity.png"

const Left_side_contact = () => {

    return (

        <div className="w-full">

            <div className="w-fit flex items-center px-2">
                <img src={message} className="w-8" />
                <p className="font-Poet xl:text-[24px] ml-2 text-[#0c1931]">Let's start something epic</p>
            </div>

            <p className="font-Poppins text-[15px] px-3 mt-4">I'm like a golden retriever when it comes to new projects - I get super excited! 🐕 Whether you're a startup with big dreams, a company looking to level up, or just someone with a cool idea, I'm all ears! 👂✨</p>

            <div className="flex flex-col mt-4">
                <div className="bg-[#e9ecef] shadow-2xs flex rounded-[10px] items-center py-2">
                    <div className="w-fit bg-gradient-to-r from-blue-400 to-purple-400 rounded-full ml-5">
                        <img src={email} className="w-15 p-4"/>
                    </div>

                    <div className="w-fit flex flex-col justify-evenly ml-7">
                        <p className="font-Poet text-[#0c1931] text-[20px]">Email Me !</p>
                        <p className="font-Poppins text-[16px] text-[#282c31] my-2">prateeks1018@gmail.com</p>
                        <p className="font-Poppins text-[12px] text-[#6d7286]">I reply faster than pizza delievery</p>
                    </div>
                </div> 


                <div className="flex items-center bg-[#e9ecef] shadow-2xs mt-2 rounded-[10px]">
                    <div className="w-fit flex justify-center items-center bg-gradient-to-r from-blue-400 to-purple-400 rounded-full ml-5">
                        <img src={call} className="w-17 p-5"/>
                    </div>

                    <div className="w-fit flex flex-col justify-evenly my-1 ml-5">
                        <p className="font-Poet text-[#0c1931] text-[20px]">Ring Ring !</p>
                        <p className="font-Poppins text-[16px] text-[#282c31] my-2">+91-7390900765</p>
                        <p className="font-Poppins text-[12px] text-[#6d7286]">Let's chat over virtual tea! ☕ </p>
                    </div>
                </div>


                <div className="bg-[#e9ecef] shadow-2xs flex items-center mt-2 rounded-[10px]">
                    <div className="w-fit flex justify-center items-center bg-gradient-to-r from-blue-400 to-purple-400 rounded-full ml-5">
                        <img src={pin} className="w-17 p-5"/>
                    </div>

                    <div className="w-fit flex flex-col justify-evenly my-1 ml-5">
                        <p className="font-Poet text-[#0c1931] text-[20px]">Find Me !</p>
                        <p className="font-Poppins text-[16px] text-[#282c31] my-2">Lucknow , Uttar Pradesh</p>
                        <p className="font-Poppins text-[12px] text-[#6d7286]">Land of Nawabs</p>
                    </div>
                </div>   


                <div className="flex flex-col xl:mt-7 shadow-2xs bg-[#e9ecef] rounded-[10px]">
                    <div className="w-fit flex mt-3 items-center ml-2">
                        <img src={tea} className="w-5 animate-bounce"/>

                        <p className="font-Poet text-[#0c1931] mx-3">Quick Stats</p>
                        
                        <img src={graph} className="w-5"/>
                    </div>

                    <div className="flex justify-evenly items-center">
                        <div className="w-fit flex flex-col items-center mt-8">
                            <p className="font-Poppins font-bold text-2xl text-[#282c31]">48 Hrs</p>
                            <p className="font-Poppins text-[#6d7286] xl:text-[14px] my-2">Response Time 🏃‍♂️</p>
                        </div>

                        <div className="w-fit flex flex-col items-center mt-4">
                            <img src={infinity} className="w-10"/>
                            <p className="font-Poppins xl:text-[14px] text-[#6d7286]">Enthusiasm Level 🎉</p>
                        </div>
                    </div>
                </div>

            </div>

        </div>

    )
}

export default Left_side_contact