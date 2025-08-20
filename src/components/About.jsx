import iconBudgeting from "/icon-budgeting.svg";
import iconOnboarding from "/icon-onboarding.svg";
import iconOnline from "/icon-online.svg";
import iconApi from "/icon-api.svg";
import Card from "./Card";

const cardsData = [
	{
		image: iconOnline,
		title: "Online Banking",
		decription:
			"Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world.",
		id: crypto.randomUUID(),
	},
	{
		image: iconBudgeting,

		title: "Simple Budgeting",
		decription:
			"  See exactly where your money goes each month. Receive notifications when you’re close to hitting your limits.",
		id: crypto.randomUUID(),
	},
	{
		image: iconOnboarding,
		title: "Fast Onboarding",
		decription:
			"We don’t do branches. Open your account in minutes online and start taking control of your finances right away.",
		id: crypto.randomUUID(),
	},
	{
		image: iconApi,
		title: "Open API",
		decription:
			"Manage your savings, investments, pension, and much more from one account. Tracking your money has never been easier.",
		id: crypto.randomUUID(),
	},
];

const About = ({ aboutRef }) => {
	return (
		<section
			ref={aboutRef}
			className="bg-Gray-100 px-8 md:px-12 lg:px-20 text-center lg:text-left lg:-mt-25 pt-16 lg:pt-25 pb-14"
		>
			<div className="w-full lg:w-1/2">
				<h2 className="text-Blue-950 text-3xl">Why choose Digitalbank?</h2>
				<p className="text-Gray-600 mt-4">
					We leverage Open Banking to turn your bank account into your financial
					hub. Control your finances like never before.
				</p>
			</div>
			<div className="grid mt-15 gap-7 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
				{cardsData.map((card) => (
					<Card
						key={card.id}
						title={card.title}
						description={card.decription}
						image={card.image}
					/>
				))}
			</div>
		</section>
	);
};

export default About;
