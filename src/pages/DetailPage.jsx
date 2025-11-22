import React, { useEffect, useMemo } from 'react'
import DetailView from '../components/DetailView'
import FeedbackModal from '../components/FeecbackModal'
import {useLocation, useNavigate, useParams} from "react-router-dom" ;
import {useDispatch, useSelector} from "react-redux";
import { addComment, deleteSuggestion, toggleUpvote, updateSuggestion } from '../store/FeedbackSlice';

function DetailPage() {
const { id } = useParams();
const sugggestionId = Number(id);
const navigate = useNavigate();
const location = useLocation();
const dispatch = useDispatch();

const suggestions = useSelector((s) => s.feedback.suggestions);
const comments = useSelector((S) => S.feedback.comments);

const feedback = useMemo(() => {
  return suggestions.find((s) => s.id === sugggestionId);
}, [suggestions, sugggestionId]);

useEffect(() => {
  if(!feedback) {
  navigate("/");
  return null;
}

}, [feedback, navigate]);

if(!feedback) return null;

const isEditRoute = location.pathname.endsWith("/edit");
const closeModal = () => navigate(-1);

const handleUpvote = () => dispatch(toggleUpvote(feedback.id));

const handleAddComments = (sugggestionId, Comment) => {
  dispatch(addComment({ sugggestionId, Comment}));
};

const handleUpdate = (payload) => {
dispatch(updateSuggestion(payload));
closeModal();
};

const handleDelete = (id) => {
  dispatch(deleteSuggestion(id));
  navigate("/");
};

  return (
    <div className='max-w-3xl mx-auto space-y-6'>
      <DetailView 
      feedback={feedback}
      comments={comments[feedback.id] || []}
      onBack={() => navigate("/")}
      onUpvote={handleUpvote}
      onOpenEdit={() => navigate(`/feedback/${feedback.id}/edit`)}
      onAddComment={handleAddComments}
      />

      <FeedbackModal 
      isOpen={isEditRoute}
      onClose={closeModal}
      onUpdate={handleUpdate}
      inDelete={handleDelete}
      editingFeedback={isEditRoute ? feedback : null}
      />
    </div>
  )
}

export default DetailPage
