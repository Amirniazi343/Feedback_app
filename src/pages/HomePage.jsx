import React, { useMemo, useState } from 'react'
import Sidebar from '../components/Sidebar'
import FeedbackList from '../components/FeedbackList'
import FeecbackModal from '../components/FeecbackModal'
import {Provider, useDispatch, useSelector} from "react-redux";
import {useLocation, useNavigate} from "react-router-dom";
import { addSuggestion, toggleUpvote } from '../store/FeedbackSlice';

function HomePage() {

const dispatch = useDispatch();
const navigate = useNavigate();
const location = useLocation();


// redux Data
const suggestions = useSelector((state) => state.feedback.suggestions);
console.log(suggestions);

// ui state local 
 const [filterCategory, setFilterCategory] = useState("All");
 const [sortBy, setSortBy] = useState("Most Upvotes");

//  if the current url is / add the odelOpen = true 
const modelOpen = location.pathname === "/add";

// derived counts from roadmap cards 
const roadmapCounts = useMemo(
  () => ({
    planned: suggestions.filter((s) => s.status === "planned").length,
    inProgress: suggestions.filter((s) => s.status === "In-Progress").length,
    live: suggestions.filter((s)=> s.status === "Live").length,
  }),
  [suggestions]
);

// handlers
const openAdd = () => navigate("/add");
const closeModel = () => navigate(-1); 

const handleAdd = (payload) => {
  dispatch(addSuggestion(payload));
  closeModel();
};

const handleUpvotes = (id) => dispatch(toggleUpvote(id));

const handleView = (item) => {
  navigate(`/feedback/${item.id}`);
};
  return (
    <div className='max-w-6xl mx-auto'>
        <div className='grid grid-cols-1 lg:grid-cols-4 gap-6'>
        <Sidebar 
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        roadmapCounts={roadmapCounts}
        openRoadmap={() => navigate("/roadmap")}
        openAdd={openAdd}
        />
        <div className='lg:col-span-3 space-y-6'>
            <div className='bg-gray-800 rounded-xl p-4 flex flex-col
            sm:flex-row items-start sm:items-center justify-between gap-4'>
                <div className='flex items-center gap-4 flex-wrap'>
                  <span className='text-white font-bold'>
                    {suggestions.length} Suggestion{" "}
                  </span>
                  <div className='flex items-center gap-2'>
                  <span className='text-gray-300 text-sm'>Sort by:</span>
                  <select 
                  name=""
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                   id=""
                   className='bg-transparent text-gray-400 font-semibold text-sm border-none outline-none cursor-pointer'
                   >
                    <option value="Most Upvotes"> Most Upvotes</option>
                    <option value="Least Upvotes"> Most Upvotes</option>
                    <option value="Most Comments"> Most Upvotes</option>
                    <option value="Least Comments"> Most Upvotes</option>
                  </select>
                  </div>
                </div>
                 <button className='bg-purple-600 hover:bg-purple-700 text-white 
                 px-4 py-2 rounded-lg font-semibold text-sm transition-all
                 whitespace-normal' onClick={openAdd}>
                    + Add Feedback
                </button> 
             </div>

             <FeedbackList
             suggestions={suggestions}
             filterCategory={filterCategory}
             sortBy={sortBy}
             onUpvote={handleUpvotes}
             onView={handleView}
             />
           </div>
        </div> 
        <FeecbackModal 
        isOpen={modelOpen}
        onClose={closeModel}
        onAdd={handleAdd}
        editingFeedback={null}
        />
    </div>
  )
}

export default HomePage
