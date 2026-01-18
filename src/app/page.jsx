import GrowthStats from "@/Components/GrowthStats";
import Hero from "@/Components/Hero";
import LatestDeals from "@/Components/LatestDeals";
import LatestMobile from "@/Components/LatestMobile";
import NewsletterCTA from "@/Components/NewsletterCTA";
import Testimonials from "@/Components/Testimonials";
import WhyChooseUs from "@/Components/WhyChooseUs";
import Image from "next/image";

export default function Home() {
  return (
   <div>
    <Hero></Hero>
    <WhyChooseUs></WhyChooseUs>
    <LatestDeals></LatestDeals>
    <Testimonials></Testimonials>
    <NewsletterCTA></NewsletterCTA>
    <GrowthStats></GrowthStats>
    <LatestMobile></LatestMobile>
   </div>
  );
}
