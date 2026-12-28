import open_envelope from "/Images/open_envelope.png"
import Contact_form from "./contact_form";
import magic from "/Images/magic_wand.png"


const Right_side_contact = () => {

    return (
        <div className="flex flex-col items-center">

            <img src={open_envelope} className="w-10" />

            <div className="flex justify-center xl:mt-0 mm:mt-2 items-center">
                <p className="font-Poet text-[#0c1931] mm:text-[21px] xl:text-[28px] p-2">Send Me Some Magic !</p>
                <img src={magic} className="w-5"/>
            </div>

            <div className="flex justify-center">
                <Contact_form />
            </div>

        </div>
    )
}

export default Right_side_contact