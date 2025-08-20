import { FiFacebook, FiInstagram, FiTwitter, FiYoutube } from "react-icons/fi";
import Button from "./Button";
import logo from "/logo-light.svg";
import { AiFillPinterest } from "react-icons/ai";

const Footer = ({ contactRef }) => {
	return (
		<footer
			ref={contactRef}
			className="bg-Blue-950 flex-col md:flex-row flex px-12 py-13 lg:py-8 items-center md:items-start md:justify-between lg-px-20"
		>
			<div className="flex flex-col md:justify-between gap-7">
				<img src={logo} alt="Light logo" className="w-48" />
				<div className="text-white flex justify-between">
					<FiFacebook />
					<FiYoutube />
					<FiTwitter />
					<AiFillPinterest />
					<FiInstagram />
				</div>
			</div>
			<ul className="text-gray-300  flex mt-8 md:mt-0 flex-col gap-3 text-base items-center md:items-start">
				<li className="hover:text-Green-500 transition duration-300 cursor-pointer">
					About Us
				</li>
				<li className="hover:text-Green-500 transition duration-300 cursor-pointer">
					Contacr
				</li>
				<li className="hover:text-Green-500 transition duration-300 cursor-pointer">
					Blog
				</li>
			</ul>
			<ul className="text-gray-300  text-base flex flex-col gap-3 items-center md:items-start mt-3 md:mt-0">
				<li className="hover:text-Green-500 transition duration-300 cursor-pointer">
					Careers
				</li>
				<li className="hover:text-Green-500 transition duration-300 cursor-pointer">
					Support
				</li>
				<li className="hover:text-Green-500 transition duration-300 cursor-pointer">
					Privacy Policy
				</li>
			</ul>
			<div className="text-Gray-100 text-base flex flex-col items-center mt-8 md:items-end gap-4">
				<Button />
				<p className="text-Gray-600">&copy; Digitalbank. All Rights Reserved</p>
			</div>
		</footer>
	);
};

export default Footer;
