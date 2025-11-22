import { X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Form } from 'react-router-dom';

function FeecbackModal({
   isOpen,
   onClose,
   onAdd,
   onUpdate,
   onDelete,
   editingFeedback
}) {

   const [formData, setFormData] = useState({
      title:"",
      category:"Feature",
      status:"planned",
      description:"",
   })

   useEffect(() => {
      if(editingFeedback) {
         setFormData({
            title: editingFeedback.title || "",
            category: editingFeedback.category || "Feature",
            status: editingFeedback.status || "planned",
            description: editingFeedback.description || "",
         });
      }else{
         setFormData({
            title:"",
            category:"Feature",
            status:"planned",
            description:"",
         });
      }
   }, [editingFeedback, isOpen]);

   if (!isOpen) return null;

   const handleSubmit = (e) => {
      e.preventDefault();
    if(editingFeedback) {
      onUpdate && onUpdate({...editingFeedback, ...formData });
    }else {
      onAdd && onAdd(formData);
    }
   };

   const handleDelete = () => {
      if (!editingFeedback) return;
      if(window.confirm("are you sure you want to delete this feedback")) {
         onDelete && onDelete(editingFeedback);
         onClose();
      }
   };

  return (
    <div className='fixed inset-0 backdrop-blur-sm flex items-center
    justify-center p-4 z-50'>
       <div className='bg-white rounded-xl max-w-lg w-full p-6 max-h-[900vh]
       overflow-y-auto'>
        <div className='flex justify-between items-center mb-6'>
          <h2 className='test-2xl font-bold text-gray-800'>
            {editingFeedback ? "Edit Feedback" : "Create New Feedback"}
          </h2>
          <button className='text-gray-400 hover:text-gray-600'
          onClick={onClose}
          >
             <X size={24}/>
          </button>
        </div>
           <form onSubmit={handleSubmit} className='space-y-6'>
            <div className='mb-2'>
                <label className='block text-sm font-bold text-gray-700 mb-2'>
                    Feedback Title
                    </label>
                    <input
                     type="text" 
                     value={FormData.title}
                     onChange={(e) => 
                        setFormData({...FormData, title: e.target.value})
                     }
                     placeholder='Add a short description headline'
                     className='w-full px-4 py-3 border border-gray-300 rounded-lg
                     focus:outline-none focus:ring-2 focus:ring-blue-500'
                     />
                </div>
            <div className='mb-2'>
                <label className='block text-sm font-bold text-gray-700 mb-2'>
                   Category {" "}
                    </label>
                   <select 
                   className='w-full px-4 py-3 border border-gray-300
                   rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
                    value={FormData.category}
                     onChange={(e) => 
                        setFormData({...FormData, category: e.target.value})
                     }
                   >
                   <option value="Feature">Feature</option>
                   <option value="UI">UI</option>
                   <option value="UX">UX</option>
                   <option value="Enhancement">Enhancement</option>
                   <option value="Bug">Bug</option>
                   </select>
                </div>
            <div className='mb-2'>
                <label className='block text-sm font-bold text-gray-700 mb-2'>
                   Status {" "}
                    </label>
                   <select
                    className='w-full px-4 py-3 border border-gray-300
                   rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
                    value={FormData.status}
                     onChange={(e) => 
                        setFormData({...FormData, status: e.target.value})
                     }
                   >
                   <option value="Planned">Planned</option>
                   <option value="In Progress">In progress</option>
                   <option value="Live">Live</option>
                   </select>
                </div>
            <div className='mb-2'>
                <label className='block text-sm font-bold text-gray-700 mb-2'>
                Feedback Details
                    </label>
                   <textarea
                    value={FormData.description}
                     onChange={(e) => 
                        setFormData({...FormData, description: e.target.value})
                     }
                   rows={4}
                   className='w-full px-4 py-3 border border-gray-300
                   rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'/>
                </div>

                <div className='flex gap-4'>
               {editingFeedback && (
                    <button className='flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg
                 font-semibold transition-all'>
                    Delete
                 </button>
               )}
                 <button className='flex-1 bg-gray-700 hover:bg-gray-800 text-white py-3 rounded-lg
                 font-semibold transition-all'
                 onClick={onClose}
                 >
                    Cancel
                 </button>
                 <button className='flex-1 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg
                 font-semibold transition-all'>
                 {editingFeedback ? "Save Change" : "Add Feedback"}
                 </button>
                </div>
            </form>
       </div>
    </div>
  )
}

export default FeecbackModal
