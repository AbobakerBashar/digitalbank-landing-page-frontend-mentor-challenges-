import logoDark from "/logo-dark.svg";
import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Button from "./Button";

export default function Header({ homeRef, aboutRef, contactRef, articlesRef }) {
	const [showMenu, setShowMenu] = useState(false);
	const menuRef = useRef(null);
	const IconContainerRef = useRef(null);
	const openIconRef = useRef(null);

	useEffect(() => {
		const handleClick = (e) => {
			if (!menuRef.current || !IconContainerRef.current) return;

			const clickedInsideMenu = menuRef.current.contains(e.target);
			const clickedOpenIcon = IconContainerRef.current.contains(e.target);
			console.log(clickedInsideMenu);
			console.log(clickedOpenIcon);
			console.log(e.target);
			if (!clickedInsideMenu && !clickedOpenIcon) {
				setShowMenu(false);
			}
		};
		document.addEventListener("click", handleClick);
		return () => document.removeEventListener("click", handleClick);
	}, []);

	const navgigateTo = (section) => {
		if (!section.current) return;
		section.current.scrollIntoView({ behavior: "smooth" });
		setShowMenu(false);
	};

	return (
		<header className="fixed z-50 w-full left-0">
			<div
				className={
					"flex py-6 z-50 shadow relative px-8 md:px-12 lg:px-20  bg-white justify-between"
				}
			>
				<img src={logoDark} alt="Dark logo" />
				<ul className="hidden lg:flex gap-5 font-semibold text-Gray-600">
					<li
						onClick={() => navgigateTo(homeRef)}
						className="hover:text-Blue-950  transition duration-300 relative after:absolute after:h-1 after:w-full after:-bottom-6 after:left-0 after:bg-Green-500 transform after:scale-x-0 hover:after:scale-x-100 cursor-pointer"
					>
						Home
					</li>
					<li
						onClick={() => navgigateTo(aboutRef)}
						className="hover:text-Blue-950 transition duration-300 relative after:absolute after:h-1 after:w-full after:-bottom-6 after:left-0 after:bg-Green-500 transform after:scale-x-0 hover:after:scale-x-100 cursor-pointer"
					>
						About
					</li>
					<li
						onClick={() => navgigateTo(contactRef)}
						className="hover:text-Blue-950 transition duration-300 relative after:absolute after:h-1 after:w-full after:-bottom-6 after:left-0 after:bg-Green-500 transform after:scale-x-0 hover:after:scale-x-100 cursor-pointer"
					>
						Contact
					</li>
					<li
						onClick={() => navgigateTo(articlesRef)}
						className="hover:text-Blue-950 transition duration-300 relative after:absolute after:h-1 after:w-full after:-bottom-6 after:left-0 after:bg-Green-500 transform after:scale-x-0 hover:after:scale-x-100 cursor-pointer"
					>
						Blog
					</li>
					<li
						onClick={() => navgigateTo(contactRef)}
						className="hover:text-Blue-950 transition duration-300 relative after:absolute after:h-1 after:w-full after:-bottom-6 after:left-0 after:bg-Green-500 transform after:scale-x-0 hover:after:scale-x-100 cursor-pointer"
					>
						Careers
					</li>
				</ul>
				<Button className={"hidden"} />
				<div
					ref={IconContainerRef}
					className="hover:bg-Cyan-300 lg:hidden cursor-pointer w-11 rounded-full flex items-center justify-center transition duration-300 text-Gray-600 h-11 hover:text-Blue-950"
				>
					<FiX
						className={`${showMenu ? "size-6" : "size-0"}`}
						onClick={() => setShowMenu(false)}
					/>
					<FiMenu
						ref={openIconRef}
						className={`${showMenu ? "size-0" : "size-6"}`}
						onClick={() => setShowMenu(true)}
					/>
				</div>
				<ul
					ref={menuRef}
					className={`absolute bg-white shadow left-6 right-6 transform transition duration-300 flex flex-col ${
						showMenu ? "scale-x-full" : "scale-x-0 "
					} items-center top-28 py-6 rounded-md gap-5 font-semibold text-gray-500`}
				>
					<li
						onClick={() => navgigateTo(homeRef)}
						className="cursor-pointer hover:text-Blue-950 transition duration-300 relative after:absolute after:h-1 after:w-full after:-bottom-3 after:left-0 after:bg-Green-500 transform after:scale-x-0 hover:after:scale-x-100"
					>
						Home
					</li>
					<li
						onClick={() => navgigateTo(aboutRef)}
						className="cursor-pointer hover:text-Blue-950 transition duration-300 relative after:absolute after:h-1 after:w-full after:-bottom-3 after:left-0 after:bg-Green-500 transform after:scale-x-0 hover:after:scale-x-100"
					>
						About
					</li>
					<li
						onClick={() => navgigateTo(contactRef)}
						className="cursor-pointer hover:text-Blue-950 transition duration-300 relative after:absolute after:h-1 after:w-full after:-bottom-3 after:left-0 after:bg-Green-500 transform after:scale-x-0 hover:after:scale-x-100"
					>
						Contact
					</li>
					<li
						onClick={() => navgigateTo(articlesRef)}
						className="cursor-pointer hover:text-Blue-950 transition duration-300 relative after:absolute after:h-1 after:w-full after:-bottom-3 after:left-0 after:bg-Green-500 transform after:scale-x-0 hover:after:scale-x-100"
					>
						Blog
					</li>
					<li
						onClick={() => navgigateTo(contactRef)}
						className="cursor-pointer hover:text-Blue-950 transition duration-300 relative after:absolute after:h-1 after:w-full after:-bottom-3 after:left-0 after:bg-Green-500 transform after:scale-x-0 hover:after:scale-x-100"
					>
						Careers
					</li>
				</ul>
			</div>
		</header>
	);
}
