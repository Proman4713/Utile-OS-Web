import { useEffect, useMemo, useState } from 'react';
import BlogCard from '../../components/UI/BlogCard';
import Header from '../../components/UI/Header';
import I18NText from '../../components/UI/I18NText';
import Section, { motioniseChildren } from '../../components/UI/Section';
import useLetAnimation from '../../utils/useLetAnimation';
import Pagination from '../../components/UI/Pagination';
import { useSearchParams } from 'react-router';
import Footer from '../../components/UI/Footer';

/**
 * @type {import('react-router').MetaFunction}
 */
export const meta = () => [
	{ title: 'The Utile OS blog' }
];

/**
 * @type {import('react-router').LoaderFunction}
 * @param {import('react-router').LoaderFunctionArgs} param0
 */
export async function loader({ request }) {
	//TODO: Fetch articles from the API instead of returning static data and implement pagination on the backend
	const pageCount = 0;

	return {
		pageCount,
		articles: [
			// {
			// 	title: 'Utile OS 26 is released!',
			// 	author: 'Utile',
			// 	date: new Date('2025-02-24T18:46:18.417Z'),
			// 	slug: 'utile-os-26-is-released',
			// 	imageUrl: 'https://github.com/user-attachments/assets/404f62d3-c9ae-4588-b36c-16e2fa699827',
			// },
		]
	}
}

export default function Blog({ loaderData }) {
	const shouldAnimate = useLetAnimation();
	const [ searchParams, setSearchParams ] = useSearchParams();

	const articlesNode = useMemo(() => {
		const staticNode = loaderData.articles.map((article, i) => {
			return <BlogCard
				key={i}
				title={article.title}
				author={article.author}
				date={article.date}
				slug={article.slug}
				imageUrl={article.imageUrl}
			/>
		});

		return motioniseChildren(
			loaderData.articles.length ? staticNode : <I18NText>no_articles</I18NText>,
			shouldAnimate,
			false, 2);
	}, [loaderData, shouldAnimate]);

	return (
		<>
			<meta property='og:title' content='The Utile OS blog' />
			<meta property='twitter:title' content='The Utile OS blog' />
			<meta property='og:description' content={`Utile OS ${import.meta.env.VITE_APP_OS_VERSION || '26'} — The minimum-friction Linux desktop`} />
			<meta name='description' content={`Utile OS ${import.meta.env.VITE_APP_OS_VERSION || '26'} — The minimum-friction Linux desktop`} />

			<Header />
			<Section divide={false}>
				<I18NText mode='brand' className='homepage-text'>utile_blog</I18NText>
				<div style={{ width: '100%' }} className='flex-cmn sub-spacing'>
					{motioniseChildren(
						<I18NText mode='regular' className='homepage-text subtitle'>featured_articles</I18NText>,
						shouldAnimate,
						false, 1
					)}
					{/* TODO: Fix the layout without this silly trick */}
					<div style={{ maxHeight: 10 }}>
						<div className='flex-row flex-wrap-wrap justify-center tight-spacing'>
							{articlesNode}

							{loaderData.pageCount > 1 && <Pagination page={parseInt(searchParams.get('page')) || 1} totalPages={loaderData.pageCount} onPageChange={(page) => setSearchParams((prev) => { prev.set('page', page); return prev; })} />}
						</div>
					</div>
				</div>
			</Section>
			<Footer	/>
		</>
	);
}