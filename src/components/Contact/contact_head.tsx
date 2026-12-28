import handshake from "/Images/handshake.png"


const Contact_head = () => {

    return (

        <div className="flex flex-col justify-center items-center">

            <div className="w-fit items-center flex justify-center mt-3">
                <p className="font-Poppins font-bold text-[#0c1931] xl:text-4xl mm:text-2xl">Let's Be Friends!</p>

                <img src={handshake} className="w-10 ml-2"/>
            </div>

            <p className="font-Poppins p-4 mm:text-[14px] xl:text-[16px] text-[#282c31] text-center">Got an awesome project? Want to grab virtual tea? Just want to say hi? <br/>I'd
            love to hear from you! Drop me a line and let's create something amazing together!</p>

        </div>
    )
}

export default Contact_head;