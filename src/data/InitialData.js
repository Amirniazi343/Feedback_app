// seed data for app 
export const initialSuggestion = [
    {
        id: 1,
        title:"Add tags for solution",
        description:"Easier to search for solutions based on a specific stack.",
        upvotes:122,
        comments:2,
        category:"Enhancement",
        upvoted:false,
        status:"planned",
    },
    {
        id: 2,
        title:"Add a dark theme option",
        description:"It would help people with light sensitivities and who prefer dark mode.",
        upvotes:99,
        comments:4,
        category:"Feature",
        upvoted:false,
        status:"In-Progress",
    },
    {
        id: 3,
        title:"Q&A within the challenge hub",
        description:"Challenge-specific Q&A would make for easy reference.",
        upvotes:65,
        comments:1,
        category:"Feature",
        upvoted:false,
        status:"planned",
    },
    {
        id: 4,
        title:"Allow image/video upload t feedback",
        description:"Images and screenshots can enhance comments on solutions",
        upvotes:51,
        comments:2,
        category:"Enhancement",
        upvoted:false,
        status:"In-Progress",
    },
    {
        id: 5,
        title:"Ability to follow others",
        description:"Stay updated on comments and solutions other people post.",
        upvotes:42,
        comments:3,
        category:"Feature",
        upvoted:false,
        status:"In-progress",
    },
    {
        id: 6,
        title:"Preview images not loading",
        description:"Challenges preview images are missing when you apply a filter.",
        upvotes:3,
        comments:0,
        category:"Bug",
        upvoted:false,
        status:"Live",
    },
];

export const initialComments = {
    2: [
    {
id:1,
name:"Muhammad Amir",
username:"@hexagon.bestagon",
avatar:"https://avatars.githubusercontent.com/u/219796444?s=400&u=074bbcea8f6eb334ae509ae97e79646d43efd240&v=4",
text:"Also ,please allow styles to be applied based on system preferences. I would love to be able to browse Frontend Mentor in the evening after my device dark mode turns on without the bright background it currently has.",
date:"2 days ago",
    },
    {
    id:2,
    name:"James Skinner",
    username:"@hummingbird1",
    avatar:"https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg?cs=srgb&dl=pexels-sulimansallehi-1704488.jpg&fm=jpg",
    text:"Second this I do a lot of late night coding and reading. Adding a dark theme can be great for preventing eye strain and the headaches that result.",
    date:"3 dats ago",

    }
]
};