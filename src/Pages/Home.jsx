import React from 'react';
import HeroSection from '../Component/UI/HeroSection';
import HeroAbout from '../Component/UI/HeroAbout';
import ServiceCard from '../Component/UI/ServiceCard';
import CatogoriesCard from '../Component/UI/CatogoriesCard';
import FeaturedProduct from '../Component/UI/FeaturedProduct';

function Home() {
    return (
       <>
       <HeroSection />
       <ServiceCard />
       <CatogoriesCard />
       <FeaturedProduct />
       
       </>
    );
}

export default Home;