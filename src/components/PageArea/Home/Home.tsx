import { About } from "../../HomepageSections/About/About";
import { AddReview } from "../../HomepageSections/AddReview/AddReview";
import { Booking } from "../../HomepageSections/Booking/Booking";
import { HairDesign } from "../../HomepageSections/HairDesign/HairDesign";
import { LashesAndBrows } from "../../HomepageSections/LashesAndBrows/LashesAndBrows";
import { Testimonials } from "../../HomepageSections/Testimonials/Testimonials";
import "./Home.css";

export function Home() {
    return (
        <div className="Home">

			<section id="about"><About /></section>
			<section id="lashes"><LashesAndBrows /></section>
			<section id="hair"><HairDesign /></section>
			<section id="booking"><Booking /></section>
			<section id="testimonials"><Testimonials /></section>
			<section id="add-review"><AddReview /></section>


        </div>
    );
}
