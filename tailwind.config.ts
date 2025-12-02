import type { Config } from "tailwindcss";

const config: Config = {
	  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}","pages/**/*.{ts,tsx}"],
	  theme: {
		extend: {
			fontFamily: {
				'cormorant-garamond': ['var(--font-cormorant-garamond)', 'serif'],
				'poppins': ['var(--font-poppins)', 'sans-serif'],	
		},
		},
	  },
	  plugins: [],
};
export default config;