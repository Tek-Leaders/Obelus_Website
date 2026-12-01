import { useParams } from 'react-router-dom';
import { StoryPage, SLUG_STORY } from '../components/common/ServiceStory';
import { productPages } from '../data/productPages';
import NotFound from './NotFound';

/*
 * One page per product (/products/:slug), in the same design as the home
 * page stories (owner 2026-11-19): video hero with serif title, then the
 * dark -> medium -> light sections built from data/productPages/<slug>.js.
 * The previous layout is kept, unused, in ProductDetailClassic.jsx.
 */
export default function ProductDetail() {
  const { slug } = useParams();
  if (!productPages[slug] || !SLUG_STORY[slug]) return <NotFound />;
  return <StoryPage id={SLUG_STORY[slug]} key={slug} />;
}
