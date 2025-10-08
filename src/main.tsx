import { createRoot } from "react-dom/client";
import { useEffect } from "react";
import App from "./App.tsx";
import "./index.css";
import AOS from "aos";
import "aos/dist/aos.css";

const Root = () => {
	useEffect(() => {
		AOS.init({
			duration: 700,
			easing: "ease-out-cubic",
			once: true,
			mirror: false,
		});
	}, []);

	return <App />;
};

createRoot(document.getElementById("root")!).render(<Root />);
