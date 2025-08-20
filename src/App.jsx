import { useRef } from "react";

import About from "./components/About";
import Articles from "./components/Articles";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Intro from "./components/Intro";

const App = () => {
	const homeRef = useRef(null);
	const aboutRef = useRef(null);
	const articlesRef = useRef(null);
	const contactRef = useRef(null);

	return (
		<div>
			<Header
				homeRef={homeRef}
				aboutRef={aboutRef}
				articlesRef={articlesRef}
				contactRef={contactRef}
			/>
			<Intro homeRef={homeRef} />
			<About aboutRef={aboutRef} />
			<Articles articlesRef={articlesRef} />
			<Footer contactRef={contactRef} />
		</div>
	);
};

export default App;
