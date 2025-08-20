import currency from "/image-currency.jpg";
import confetti from "/image-confetti.jpg";
import plane from "/image-plane.jpg";
import restaurant from "/image-restaurant.jpg";
import Article from "./Article";
const articlesData = [
	{
		alt: "Currency",
		image: currency,
		id: crypto.randomUUID(),
		by: "By Claire Robinson",
		title: "Receive money in any currency with no fees",
		description:
			"The world is getting smaller and we’re becoming more mobile. So why should you be forced to only receive money in a single …",
	},
	{
		alt: "Restaurant",
		image: restaurant,
		id: crypto.randomUUID(),
		title: "Treat yourself without worrying about money",
		by: "By Wilson Hutton",
		description:
			"Our simple budgeting feature allows you to separate out your spending and set realistic limits each month. That means you …",
	},
	{
		alt: "Plane",
		image: plane,
		id: crypto.randomUUID(),
		title: "Take your Digitalbank card wherever you go",
		by: "By Wilson Hutton",
		description:
			"We want you to enjoy your travels. This is why we don’t charge any fees on purchases while you’re abroad. We’ll even show you …",
	},
	{
		alt: "Confetti",
		image: confetti,
		id: crypto.randomUUID(),
		title: "Our invite-only Beta accounts are now live!",
		by: "By Claire Robinson",
		description:
			"After a lot of hard work by the whole team, we’re excited to launch our closed beta. It’s easy to request an invite through the site ...",
	},
];
const Articles = ({ articlesRef }) => {
	return (
		<section
			ref={articlesRef}
			className="py-16 bg-Gray-50 px-8 md:px-12 lg:px-20"
		>
			<h3 className="text-Blue-950 text-3xl mb-8">Latest Articles</h3>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				{articlesData.map((article) => (
					<Article
						key={article.id}
						title={article.title}
						image={article.image}
						by={article.by}
						description={article.description}
						alt={article.alt}
					/>
				))}
			</div>
		</section>
	);
};

export default Articles;
