import styles from '../../styles/BlogCard.module.css';
import { motion } from 'motion/react';
import I18NText from './I18NText';
import { useContext } from 'react';
import { AppThemeContext } from '../../contexts/colours';
import { localeContext } from '../../contexts/localeManagement';
import { useNavigate } from 'react-router';

// TODO
export default function BlogCard({
	title='',
	slug='',
	author='',
	date=new Date(),
	imageUrl='',
	...props
}) {
	const { colours } = useContext(AppThemeContext);
	const { appText, dateLocale, isRTL } = useContext(localeContext);
	const navigate = useNavigate();

	return (
		<motion.div
			style={{
				backgroundImage: `linear-gradient(to bottom, ${colours.dynamicWhite}BF 10%, #00000000 30%), url(${imageUrl})`,
			}}
			className={`flex-cmn justify-space-between ${styles.container}`}
			onClick={() => navigate(`/blog/${slug}`)}
			{...props}
		>
			<div className='flex-row sub-spacing justify-start align-end' style={{ [isRTL ? 'flexDirection' : '']: 'row-reverse' }}>
				{/* TODO: Offer a unique way to get multilingual blog titles at one point */}
				<I18NText mode='brand' className={styles.title} style={{ color: colours.dynamicBlack }}>{title}</I18NText>
				<I18NText mode='subtext' className={styles.detail} style={{ color: colours.dynamicBlack }}>{appText['by_author']} {author}</I18NText>
			</div>
			<div className='flex-row align-end' style={{ alignSelf: isRTL ? 'flex-start' : 'flex-end' }}>
				<I18NText mode='regular' className={styles.detail} style={{ color: colours.dynamicBlack }}>{date.toLocaleDateString(dateLocale)}</I18NText>
			</div>
		</motion.div>
	);
}