import Button from "./Button";
import phonesImg from "/image-mockups.png";

function Intro({ homeRef }) {
	return (
		<section
			ref={homeRef}
			className="flex bg-Gray-50 flex-col items-center  gap-8 lg:gap-0 overflow-hidden lg:flex-row"
		>
			<div className="lg:order-1 order-2 lg:max-w-130 flex gap-4 pb-16 pt-16 lg:pt-0 flex-col px-12 lg:px-20 text-center lg:text-left items-center lg:items-start">
				<h2 className="text-Blue-950 text-3xl md:text-5xl">
					Next generation digital banking
				</h2>
				<p className="text-Gray-600">
					Take your financial life online. Your Digitalbank acount will be
					one-stop for sending, saving, budgeting, investing, and much more.
				</p>
				<Button className={"mt-2"} />
			</div>
			<div className="-top-28 lg:-top-50 lg:left-40 left-0 -mb-50 relative bg-[url(/bg-intro-mobile.svg)] bg-cover px-8  lg:bg-[url(/bg-intro-desktop.svg)] order-1 ">
				<img src={phonesImg} alt="Phones" />
			</div>
		</section>
	);
}

export default Intro;
