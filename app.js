const reviews = [
  {
    name:"Abdul Rahman",
    role: "frontend ddeveloper",
    review:"Ali is a highly skilled frontend developer. His code is clean, responsive, and performance-optimized. He consistently delivers modern UI and a smooth user experience in every project.",
    image:"https://media.istockphoto.com/id/1327592389/vector/default-avatar-photo-placeholder-icon-grey-profile-picture-business-man.jpg?s=612x612&w=0&k=20&c=kl9_IgA2ixssEdoXGJW7vuBh6lzL_RvYWgWB20TdzCA="
  },
  {
    name:"Saqib",
    role: "UI Designer",
    review:"Sara has a strong understanding of design. She creates pixel-perfect layouts and mobile-responsive interfaces. She is also excellent at team collaboration and meeting deadlines.",
    image:"https://media.istockphoto.com/id/1327592389/vector/default-avatar-photo-placeholder-icon-grey-profile-picture-business-man.jpg?s=612x612&w=0&k=20&c=kl9_IgA2ixssEdoXGJW7vuBh6lzL_RvYWgWB20TdzCA="
  },
  {
    name:"Ahmed",
    role: "Software Developer",
    review:"Ahmed has strong expertise in JavaScript and React. He turns complex features into simple, user-friendly solutions. His main focus is always on speed and usability",
    image:"https://media.istockphoto.com/id/1327592389/vector/default-avatar-photo-placeholder-icon-grey-profile-picture-business-man.jpg?s=612x612&w=0&k=20&c=kl9_IgA2ixssEdoXGJW7vuBh6lzL_RvYWgWB20TdzCA="
  }
];

let index = 0;

function showReview(){
  document.getElementById("name").innerText = reviews[index].name;
  document.getElementById("role").innerText = reviews[index].role;
  document.getElementById("review").innerText = reviews[index].review;
  document.getElementById("image").src = reviews[index].image;
}

function changeReview(direction){
  index += direction;
  if(index < 0) index = reviews.length - 1;
  if(index >= reviews.length) index = 0;
  showReview();
}

showReview();