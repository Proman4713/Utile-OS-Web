import '../../styles/Footer.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useContext } from 'react';
import { AppThemeContext } from '../../contexts/colours';
import I18NText from './I18NText';
import lockup from '../../assets/SVGs/lockup-transparent.svg'
import { Link, useNavigate } from 'react-router';
import { faGithub, faYoutube, faMastodon } from '@fortawesome/free-brands-svg-icons';
import { faCoffee, faDownload, faEnvelope, faLegal, faShieldHalved, faWarning } from '@fortawesome/free-solid-svg-icons';
import useWindowDimensions from '../../utils/windowDimensions';
import { localeContext } from '../../contexts/localeManagement';
import { faKoFi } from '@fortawesome/free-brands-svg-icons';
import { faHeart } from '@fortawesome/free-regular-svg-icons';

function Social({ icon, to='', external=true, innerKey, RTL }) {
	const content = <>
		<FontAwesomeIcon style={{ fontSize: '1.6em' }} icon={icon} />
	</>
	const className = `${RTL ? 'flex-row-reverse' : 'flex'} align-center social`;

	let component = <></>;

	if (external) {
		component = (
			<a key={innerKey} className={className} href={to} target='_blank' rel='noopener noreferrer'>
				{content}
			</a>
		)
	} else {
		component = (
			<Link key={innerKey} className={className} to={to}>
				{content}
			</Link>
		)
	}
	return component
}

// For potential future use, the default paragraphs and socials can be overridden by passing in props to the Footer component.
// This allows for flexibility in customising the footer content based on different pages or contexts within the website.
export const defaultParagraphs = [
	'experimental_only', 'support_us', 'made_with_passion', 'copyright'
]

export const defaultSocials = [
	[faMastodon, 'https://floss.social/@proman4713'],
	[faYoutube, 'https://youtube.com/@lots_of_codeswallop'],
	[faGithub, 'https://github.com/Proman4713/Utile-OS'],
	[faCoffee, 'https://buymeacoffee.com/codeswallop'],
	[faKoFi, 'https://ko-fi.com/codeswallop'],
	[faHeart, 'https://github.com/sponsors/Proman4713'],
	[faShieldHalved, '/privacy', false],
]

export default function Footer({ paragraphs=defaultParagraphs, socials=defaultSocials }) {
	const { colours } = useContext(AppThemeContext);
	const { isMobile } = useWindowDimensions();
	const { isRTL } = useContext(localeContext);

	return (
		<>
			<div className='flex justify-space-between align-center' style={{ minHeight: 256, backgroundColor: colours.brand + '44', [isRTL ? 'flexDirection' : '']: 'row-reverse', zIndex: 9999, padding: 20 }}>
				<div className='flex-cmn justify-space-between align-center' style={{ height: '100%', [isMobile ? '' : 'maxWidth']: 560 }}>
					<img
						src={lockup}
						alt='Utile OS lockup'
						style={{ height: 80 }}
					/>
					{paragraphs.map((p, i) => {
						return <I18NText key={i} mode='subtext' className='homepage-text footnote'>{p}</I18NText>
					})}
				</div>
				<div className='justify-space-between align-start no-mobile' style={{ height: '100%', gap: 20 }}>
					{socials.map((social=[], i) => {
						return <Social key={i} RTL={isRTL} innerKey={i} icon={social[0] || null} to={social[1] || ""} external={social[2]} />
					})}
				</div>
			</div>
		</>
	);
}