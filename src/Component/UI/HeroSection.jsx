

function HeroSection() {
    return (
        <section className="py-5">
          <div className="max-w-7xl   w-[90%] h-fit m-auto  flex flex-col md:flex-row  gap-10">
            {/* main images + content */}
            <div className="w-full md:w-2/3  relative   flex  text-center text-white ">
              <img src='./img/carousel-1.jpg'  alt="Mens fasion img"  className="brightness-50 object-cover h-full w-full"/>
              <div className="absolute w-full h-full text-center top-0 left-0 flex flex-col justify-center items-center gap-1 md:gap-3">
                  <h1 className="text-sm md:text-2xl font-bold">Shop Ease</h1>
                  <p>Your 1 Step shopping application for most exlusive brands is here</p>
                  <button className="py-2 px-4 mt-4 font-bold border-2  hover:bg-blue-800 transition hover:cursor-pointer ">Shop Now</button>
                  </div>
            </div>
            {/* side 2 images */}
            <div className="w-full md:w-1/3 flex flex-row md:flex-col justify-around items-center gap-10 text-white">
              <div className="overflow-hidden  relative group h-[110px] md:h-full">
                  <img src='./img/offer-1.jpg'  alt="Mens fasion img"  className="brightness-50 w-full h-full object-center transition duration-300 group-hover:scale-115 group-hover:rotate-3 "/>
                  <div className="absolute w-full h-full text-center  inset-0 flex flex-col justify-center items-center gap-1 md:gap-3">
                  <h3 className="text-sm md:text-xl font-semibold">Save 20%</h3>
                  <h1 className="text-sm md:text-2xl font-bold">Special Offer</h1>
                  <button className="py-2 px-4 mt-4  font-bold bg-blue-600  hover:bg-blue-800 hover:cursor-pointer">Shop Now</button>
                  </div>
              </div>
              <div className="overflow-hidden  relative group h-[110px] md:h-full">
                  <img src='./img/offer-2.jpg'  alt="Mens fasion img"  className="brightness-50 w-full h-full object-center transition duration-300 group-hover:scale-115 group-hover:rotate-3 "/>
                  <div className="absolute w-full h-full text-center  inset-0 flex flex-col justify-center items-center gap-1 md:gap-3">
                  <h3 className="text-sm md:text-xl font-semibold">Save 20%</h3>
                  <h1 className="text-sm md:text-2xl font-bold">Special Offer</h1>
                  <button className="py-2 px-4 mt-4 font-bold bg-blue-600  hover:bg-blue-800 hover:cursor-pointer">Shop Now</button>
                  </div>
              </div>
              </div>
          </div>
        </section>
    );
}

export default HeroSection;