import { ReviewModel } from "../../../Models/ReviewModel";
import "./ReviewCard.css";

type ReviewCardProps = {
    review: ReviewModel;
    isActive?: boolean;
    onClick?: () => void;
};

export function ReviewCard(props: ReviewCardProps) {
    return (
        <div 
            className={`ReviewCard ${props.isActive ? 'active' : ''}`}
            onClick={props.onClick}
            style={{ cursor: props.onClick ? 'pointer' : 'default' }}
        >
			<div className="image-container">
                <img src={props.review.imageUrl} alt={props.review.name} />
            </div>
            
            <div className="content-container">
                    <span className="service-type">{props.review.serviceType}</span>
                <div className="client-details">
                    <span className="client-name">{props.review.name}</span>
                    <p className="review-content">{props.review.content}</p>
                </div>
                <div className="spacer" style={{borderBottom: '1px dashed #fff', marginTop: '10px'}}></div>
            </div>

        </div>
    );
}
