
  
function Footer() {
  return (
    <div className="bg-gray-500 flex flex-row gap-25 justify-center border-b-2 border-black pb-2 h-screen">
      <div>
      <h1 className=" font-bold text-black text-3xl flex">Contact</h1>
      <p className="text-black">i would love to hear about your project and how i <br />could help.Please fill n the form,and i will get back <br />to you as soon as possible.</p>
      
      <div className="text-center flex flex-col">
        <label className="mr-[260px]" htmlFor="">Name</label>
        <input type="text"
        placeholder="Name"
        className="border-b-2 border-black space-y-5 w-[300px] mx-auto"/>
      </div>
        <div className="text-center flex flex-col">
        <label className="mr-[260px]" htmlFor="">Email</label>
        <input type="text"
        placeholder="Email"
        className="border-b-2 border-black space-y-5 w-[300px] mx-auto"/>
      </div>
      <div className="text-center flex flex-col">
        <label className="mr-[260px]" htmlFor="">Message</label>
        <input type="text"
        placeholder="Message"
        className="border-b-2 border-black space-y-5 w-[300px] mx-auto"/>
      </div>
     </div>
     <div><h1 className=" pr-80  underline decoration-black pt-9 underline-offset-9">SEND MESSAGES</h1></div>
     <div>
      <h2 className="font-bold">adamkeyes</h2>
     </div>
    
    </div>

  )
}

export default Footer
