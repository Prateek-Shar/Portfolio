import cool from "/Images/cool.png"
import hi from "/Images/human_hi.png"

const About = () => {
    
    return (

        <>

            <div className="w-full flex flex-col justify-center items-center mt-20">

                <img src={cool} className="w-14"/>

                <div className="flex justify-center items-center mt-2">
                    <p className="xl:text-4xl text-[#0c1931] font-Poppins font-bold mm:text-2xl">About This Human</p>

                    <img src={hi} className="xl:p-2 mm:p-0 w-15"/>
                </div>

                <div className="flex justify-center mb-2 mm:mt-2">
                    <div className="xl:w-[70%] mm:w-[90%]">
                        <p className="font-Poppins text-[#282c31] text-[16px] mm:text-[15px] text-center">Hey there! 👋 I'm a tea-powered developer who believes code should be as fun to write as it is to use! When I'm not turning ideas into reality, you'll find me debugging with rubber ducks 🦆 and high-fiving my computer when it works! 🖥️✋</p>
                    </div>
                </div>

            </div>

        </>
    
    )
}

export default About;   