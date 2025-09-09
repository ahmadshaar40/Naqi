import Layout from '../components/Layout';
import MainTabs from "../components/MainTabs";
import CustomCarousel from '../components/CustomCarousel';
import MainSections from "../components/MainSections";
import ShopSection from "../components/ShopSection";
import AdsSection from "@/components/AdsSection";
import MainCatProducts from "@/components/MainCatProducts";
import FastSection from "../components/FastSection";
import Certificates from "../components/Certificates";
export default function Home() {
  return (
    <Layout>
     <CustomCarousel />
       <MainTabs />
         <MainSections />
           <ShopSection />
            <AdsSection />
               <MainCatProducts />
                 <FastSection />
                   <Certificates />
    </Layout>
  );
}
