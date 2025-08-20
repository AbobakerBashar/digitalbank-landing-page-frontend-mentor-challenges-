const Button = ({ className }) => {
	return (
		<button
			className={`${className} font-semibold lg:block bg-gradient-to-tr cursor-pointer transition duration-300  hover:opacity-65 px-6 py-3 rounded-full from-Cyan-400 to-Green-500 text-Gray-50`}
		>
			Request Invite
		</button>
	);
};

export default Button;
