import playground from "/Images/playground.png"
import gamepad from "/Images/gamepad.png"

const Project_head = () => {

    return (
        <div className="w-[80%] flex flex-col items-center">

            <img src={playground} className="w-10" />

            <div className="flex justify-center items-center mt-3">
                <p className="font-Poppins xl:text-4xl font-bold mm:text-[22px] text-[#0c1931]">My Project Playground</p>
                <img src={gamepad} className="w-8 ml-3"/>
            </div>

            <p className="mt-4 font-Poppins xl:text-[17px]  mm:text-[13px] text-[#282c31] text-center">Welcome to my digital circus! 🎪 These are some of my favorite creations that I've built with<br /> lots of ☕, a sprinkle of ✨, and way too much excitement! 🤩</p>
        
        </div>
    )
}

export default Project_head