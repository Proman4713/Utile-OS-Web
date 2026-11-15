import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styles from '../../styles/Pagination.module.css';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { localeContext } from '../../contexts/localeManagement';
import { useContext } from 'react';

// TODO: Handle more than 10
export default function Pagination({ page=1, totalPages=10, onPageChange=() => {} }) {
	const { isRTL } = useContext(localeContext);

	return (
		<div className={`flex-row justify-center ${styles.container}`} style={{ gap: 20, [isRTL ? 'flexDirection' : '']: 'row-reverse' }}>
			<button
				className={`${styles.page} ${styles.prevNext}`}
				onClick={() => onPageChange(page - 1)}
			>
				<FontAwesomeIcon
					icon={isRTL ? faChevronRight : faChevronLeft}
				/>
			</button>

			<div className='flex-row justify-center' style={{ gap: 5, [isRTL ? 'flexDirection' : '']: 'row-reverse' }}>
				{new Array(totalPages).fill(null).map((_, index) => {
					const pageNumber = index + 1;
					
					return (
						<button
							key={pageNumber}
							className={`${styles.page} ${pageNumber === page ? styles.active : ''}`}
							onClick={() => onPageChange(pageNumber)}
						>
							{pageNumber}
						</button>
					);
				})}
			</div>

			<button
				className={`${styles.page} ${styles.prevNext}`}
				onClick={() => onPageChange(page + 1)}
			>
				<FontAwesomeIcon
					icon={isRTL ? faChevronLeft : faChevronRight}
				/>
			</button>
		</div>
	);
}