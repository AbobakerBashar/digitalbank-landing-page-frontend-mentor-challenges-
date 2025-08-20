const Article = ({ title, image, by, description, alt }) => {
	return (
		<div className="flex gap-2 pb-8 shadow bg-white rounded-md flex-col overflow-hidden">
			<img src={image} alt={alt} />
			<p className="px-6 font-medium text-Gray-600">{by}</p>
			<h4 className="px-6 text-xl transition duration-300 hover:text-Green-500 cursor-pointer font-medium text-gray-600">
				{title}
			</h4>
			<p className="px-6 text-base text-Gray-600 font-medium">{description}</p>
		</div>
	);
};

export default Article;
