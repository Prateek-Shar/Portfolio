import redirect from "/Images/redirect.png";
import { useRef } from "react";


const More_project_bt = () => {

    const ClickToGithub = () => {
        window.open("https://github.com/Prateek-Shar?tab=repositories" , "_blank")
    }

    const arrow = useRef<HTMLImageElement>(null)

    const showAnim = () => {

        if(arrow.current) {
            arrow.current.classList.add("animate-arrow")
        }

    }
   

    return (

        <div className="shadow-2xs w-fit xl:flex bg-[#e9ecef] xl:rounded-[10px] xl:justify-center items-center flex rounded-[10px] hover:cursor-pointer px-4 py-2" onClick={ClickToGithub} onMouseEnter={showAnim}>

            <p className="font-Poet xl:text-[20px] ml:text-[14px] text-[#495057]">Explore More Projects</p>

            <img src={redirect} className="w-4 ml-2" ref={arrow} />

        </div>
        
    )
}


export default More_project_bt