import resume from "/Images/resume.png"

const openResume = () => {
    window.open("/resume.pdf" , "_blank") 
}

const Resume_Button = () => {
    
    return (
        
        <button className="flex button-gradient shadow-md hover:cursor-pointer px-3 py-2 cursor-pointer rounded-[10px]" onClick={openResume} >
            <p className="font-Poppins xl:text-[14px] mm:text-[12px]">Resume</p>

            <img src={resume} className="w-5 ml-2"/>
        </button>   
    )
}

export default Resume_Button;
