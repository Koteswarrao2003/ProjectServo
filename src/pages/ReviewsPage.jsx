import Reviews from "../components/Reviews";
import useRevealOnScroll from "../hooks/useRevealOnScroll";

function ReviewsPage() {
  useRevealOnScroll();
  return <Reviews />;
}

export default ReviewsPage;
