import "../../styles/Section.css"
import React, { useCallback, useContext, useMemo } from "react";
import { AppThemeContext } from "../../contexts/colours";
import useLetAnimation from "../../utils/useLetAnimation";
import useWindowDimensions from "../../utils/windowDimensions";

/**
 * @param {React.ReactNode} children
 * @param {boolean} shouldAnimate
 * @param {boolean} slow
 * @param {number} offset The offset of the animation delay for the children, in case this function is used in a nested component
 * @returns {React.ReactNode}
 * Automatically use motion to fade-in the children of the component in which this function is used
 */
export function motioniseChildren(children, shouldAnimate, slow, offset=0) {
	return React.Children.map(children, (child, i) => {
		const factor = i + offset;

		return React.cloneElement(
			child,
			{
				key: `section-child-${i}-${shouldAnimate}`,
				initial: shouldAnimate ? { opacity: 0, transform: "translateY(30px)" } : false,
				whileInView: shouldAnimate ? { opacity: 1, transform: "translateY(0px)" } : false,
				transition: shouldAnimate ? { duration: slow ? 1 : 0.4, delay: 0.3 + (factor * (slow ? 0.8 : 0.3)) } : false,
				viewport: shouldAnimate ? { once: true } : false
			}
		);
	});
}

export default function Section({
	background=false,
	backgroundConfig={
		imageUrl: "/logo_original.png",
		imageSrc: null,
		imageBg: "white"
	},
	id = "",
	noGap=false,
	divide=true,
	slow=false,
	children
}) {
	const shouldAnimate = useLetAnimation();
	const { isDesktop } = useWindowDimensions();

	const sectionStyles = useMemo(() => ({
		container: {
			display: "flex",
			flexDirection: "column",
			gap: noGap ? 0 : 32,
			backgroundSize: "cover",
			justifyContent: "center",
			alignContent: "center",
			alignItems: "center",
			minHeight: "100vh"
		}
	}), [noGap]);

	const renderChildren = useMemo(() => {
		return motioniseChildren(children, shouldAnimate, slow);
	}, [children, shouldAnimate, slow])

	return (
		<>
			<section className="section" id={id} style={sectionStyles.container}>
				{background
					? <>
						<div className="SectionLayer Layer-0" style={{
							backgroundColor: backgroundConfig.imageBg,
							backgroundImage: backgroundConfig.imageSrc || `url("${backgroundConfig.imageUrl}")`,
							backgroundRepeat: "no-repeat"
						}} />
						<div className="SectionLayer" style={{ backgroundColor: "black", opacity: 0.5 }} />
					</>
					: null}
				{renderChildren}
			</section>
			{(divide && isDesktop) && <div style={{ width: 10, minHeight: 200, backgroundColor: "transparent", opacity: 0.5 }} />}
		</>
	);
}