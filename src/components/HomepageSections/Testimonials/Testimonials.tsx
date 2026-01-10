import { useEffect, useState, useRef } from "react";
import "./Testimonials.css";
import { ReviewModel } from "../../../Models/ReviewModel";
import { reviewService } from "../../../Services/ReviewService";
import { ReviewCard } from "../../ElementsArea/ReviewCard/ReviewCard";

export function Testimonials() {
    const [reviews, setReviews] = useState<ReviewModel[]>([]);
    const [activeIndex, setActiveIndex] = useState(0);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const cardsContainerRef = useRef<HTMLDivElement>(null);
    const touchStartX = useRef<number | null>(null);
    const touchEndX = useRef<number | null>(null);

    useEffect(() => {
        async function fetchData() {
            const reviews = await reviewService.getAllReviews();
            setReviews(reviews);
        }
        fetchData();
    }, []);

    // Reset activeIndex when reviews change
    useEffect(() => {
        if (reviews.length > 0 && activeIndex >= reviews.length) {
            setActiveIndex(Math.max(0, reviews.length - 1));
        }
    }, [reviews, activeIndex]);

    // Calculate translateX to center the active card
    // Simplified calculation using LTR positioning
    const getTranslateX = () => {
        if (reviews.length === 0 || !wrapperRef.current) return 0;
        
        const wrapperWidth = wrapperRef.current.offsetWidth || window.innerWidth;
        const isMobile = wrapperWidth <= 768;
        
        // Card dimensions matching CSS (ReviewCard.css)
        const cardWidth = isMobile ? wrapperWidth * 0.55 : 280;
        const cardMargin = isMobile ? 10 : 20; // Margin on each side from CSS
        const gap = isMobile ? 8 : 10; // Gap between cards from CSS
        
        // Calculate spacing: each card takes cardWidth + 2*margin, plus gap to next card
        const cardTotalWidth = cardWidth + (cardMargin * 2); // Card + margins
        const cardSpacing = cardTotalWidth + gap; // Total space per card including gap
        
        // Position of active card's center from container's left edge
        // Card 0: starts at margin, center at margin + cardWidth/2
        // Card 1: starts at margin + cardWidth + margin + gap = margin + cardTotalWidth + gap
        // Card i: center = margin + (i * cardSpacing) + cardWidth/2
        const cardLeftEdge = cardMargin + (activeIndex * cardSpacing);
        const cardCenter = cardLeftEdge + (cardWidth / 2);
        
        // Viewport center (where we want the card center to be)
        const viewportCenter = wrapperWidth / 2;
        
        // Calculate translateX: viewport center minus card center position
        // translateX = viewportCenter - cardCenter
        const translateX = viewportCenter - cardCenter;
        
        return translateX;
    };

    // Handle card click
    const handleCardClick = (index: number) => {
        if (index >= 0 && index < reviews.length) {
            setActiveIndex(index);
        }
    };

    // Touch swipe handlers
    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
        touchEndX.current = null;
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        touchEndX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = () => {
        if (touchStartX.current === null || touchEndX.current === null) return;
        
        const diff = touchStartX.current - touchEndX.current;
        const minSwipeDistance = 50;
        
        if (Math.abs(diff) > minSwipeDistance) {
            if (diff > 0 && activeIndex < reviews.length - 1) {
                // Swipe left (move to next card)
                setActiveIndex(activeIndex + 1);
            } else if (diff < 0 && activeIndex > 0) {
                // Swipe right (move to previous card)
                setActiveIndex(activeIndex - 1);
            }
        }
        
        touchStartX.current = null;
        touchEndX.current = null;
    };

    return (
        <div className="testimonials-wrapper" ref={wrapperRef}>
            <div 
                className="Testimonials"
                ref={cardsContainerRef}
                style={{
                    transform: `translateX(${getTranslateX()}px)`,
                    transition: 'transform 0.5s ease-in-out'
                }}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                {reviews.map((r, index) => (
                    <ReviewCard 
                        key={r.id}
                        review={r}
                        isActive={index === activeIndex}
                        onClick={() => handleCardClick(index)}
                    />
                ))}
            </div>
        </div>
    );
}

