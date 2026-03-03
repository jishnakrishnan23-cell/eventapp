import React, { useState } from "react";
import "./Reviews.css";

const initialReviews = [
  {
    id: 1,
    name: "Anjali Sharma",
    rating: 5,
    comment: "Eventora made my wedding day absolutely magical! Every detail was perfect.",
    date: "Feb 15, 2026"
  },
  {
    id: 2,
    name: "Rahul Verma",
    rating: 4,
    comment: "Great corporate event planning. The AV setup was top-notch.",
    date: "Jan 10, 2026"
  },
  {
    id: 3,
    name: "Sneha Kapoor",
    rating: 5,
    comment: "The birthday party theme was so creative. My daughter loved it!",
    date: "Mar 01, 2026"
  }
];

function Reviews() {
  const [reviews, setReviews] = useState(initialReviews);
  const [newReview, setNewReview] = useState({ name: "", rating: 5, comment: "" });

  const handleRatingClick = (rate) => {
    setNewReview({ ...newReview, rating: rate });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) {
      alert("Please fill in all fields");
      return;
    }

    const reviewToAdd = {
      id: Date.now(),
      ...newReview,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    };

    setReviews([reviewToAdd, ...reviews]);
    setNewReview({ name: "", rating: 5, comment: "" });
    alert("Thank you for your review!");
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={i < rating ? "star filled" : "star"}>★</span>
    ));
  };

  return (
    <div className="reviews-section">
      <div className="reviews-container">
        <h2>Customer Reviews & Ratings</h2>
        
        <div className="reviews-grid-layout">
          {/* Review Form */}
          <div className="add-review-card">
            <h3>Share Your Experience</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your Name</label>
                <input 
                  type="text" 
                  value={newReview.name} 
                  onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                  placeholder="Enter your name"
                />
              </div>
              
              <div className="form-group">
                <label>Rating</label>
                <div className="rating-input">
                  {[1, 2, 3, 4, 5].map((rate) => (
                    <span 
                      key={rate} 
                      className={rate <= newReview.rating ? "star-input filled" : "star-input"}
                      onClick={() => handleRatingClick(rate)}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Your Feedback</label>
                <textarea 
                  rows="4" 
                  value={newReview.comment}
                  onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                  placeholder="Tell us what you loved..."
                ></textarea>
              </div>

              <button type="submit" className="submit-review-btn">Post Review</button>
            </form>
          </div>

          {/* Reviews List */}
          <div className="reviews-list">
            {reviews.map((review) => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <div className="review-user">
                    <strong>{review.name}</strong>
                    <div className="stars">{renderStars(review.rating)}</div>
                  </div>
                  <span className="review-date">{review.date}</span>
                </div>
                <p className="review-comment">"{review.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reviews;