const Card = ({ image, title, description }) => {
	return (
		<div className="flex flex-col items-center lg:items-start gap-6">
			<img src={image} className="w-13 mb-2" alt={`${title} icon`} />
			<h3 className="text-Blue-950 text-xl">{title}</h3>
			<p className="text-Gray-600">{description}</p>
		</div>
	);
};

export default Card;
