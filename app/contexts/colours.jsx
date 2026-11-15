import {
	createContext,
	useCallback,
	useEffect,
	useMemo,
	useState
} from "react";

export const AppThemeContext = createContext();

const Appearance = {
	getColourScheme: () => {
		return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? "dark" : "light";
	},
	addChangeListener: (func) => {
		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		const listener = (e) => func(e);
		mediaQuery.addEventListener('change', listener);

		return {
			remove: () => mediaQuery.removeEventListener('change', listener)
		};
	}
}

export function AppThemeProvider({
	children
}) {
	const [dark, setDark] = useState(false);
	/*
		It starts light, until it's time for getApplicationTheme to run and determine the theme. Where the localStorage is checked, and automatic
		is applied if no localStorage theme is found. If automatic is applied, the device's colour scheme is checked and applied to the dark state.

		getApplicationTheme runs once *without* assuming 'automatic' at render, which allows it to determine the theme from user settings as described
		then put it in this state. Then, if `theme` is 'automatic' (for whichever of the two reasons), it will run again every time the device's colour
		scheme changes while assuming 'automatic' right away, and update the dark state accordingly.
	*/
	const [theme, setTheme] = useState("light");

	/**
	 * A function to asynchronously get the application theme.
	 *
	 * @return {boolean} the application theme
	 */
	const getApplicationTheme = (determinedAutomatic = false) => {
		if (determinedAutomatic === true) {
			const deviceColourScheme = Appearance.getColourScheme();
			setTheme("automatic")
			return deviceColourScheme === 'dark';
		}
		try {
			if (typeof window === "undefined") return false;
			const themeSetting = localStorage.getItem('theme');

			if (themeSetting !== null && themeSetting !== 'automatic') {
				setTheme(themeSetting);
				return themeSetting === "dark";
			} else {
				const deviceColourScheme = Appearance.getColourScheme();
				setTheme("automatic");
				return deviceColourScheme === 'dark';
			}
		} catch (error) {
			//* console.error('Failed to fetch the theme from localeStorage:', error);
			return false;
		}
	}

	/**
	 * Set the runtime theme based on the application theme.
	 *
	 * @return {Promise<void>} 
	 * @param {boolean} determinedAutomatic Whether the theme was determined as automatic
	 */
	const setRuntimeTheme = useCallback((determinedAutomatic = false) => {
		const theme = getApplicationTheme(determinedAutomatic);
		
		setDark(theme);
	}, [])

	useEffect(() => {
		//* console.log("theme changed")
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setRuntimeTheme()

		const sub = Appearance.addChangeListener(() => {
			if (theme === "automatic") {
				setRuntimeTheme(true)
			}
		});
		return () => sub.remove()
	}, [theme])

	/**
	 * Returns an object containing colour values based on the value of `dark` variable.
	 *
	 * @returns {object} An object with colour values
	 */
	const colours = useMemo(() => ({
		primary: "#B39169",
		secondary: "#AC8B65",
		tertiary: "#69B391",
		quaternary: "#9169B3",
		monochromatic: "#9B784E",

		// hsl(184, 10%, 25%)
		grey: "#394546",
		// hsl(184, 10%, 55%)
		light_grey: "#819698",

		brand: "#1A5E63",
		darkenedBrand: "color-mix(in srgb, #1A5E63 100%, #000 100%)",

		/*
			! We currently do not have a dark mode as the website's design is relatively neutral, so we'll comment out the dark mode colours for now.
			! dynamicWhite shall be black and dynamicBlack shall be white in light mode, and vice versa in dark mode.
		*/
		dynamicWhite: /*dark ? "#ffffff" : */"#000000",
		dynamicBlack: /*dark ? "#000000" : */"#ffffff",
	}), [dark])

	return (
		<AppThemeContext.Provider value={
			{
				dark,
				getApplicationTheme,
				setRuntimeTheme,
				colours,
				theme
			}
		}>
			{children}
		</AppThemeContext.Provider>
	)
}