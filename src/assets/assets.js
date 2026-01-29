import logo from './logo.jpg' 
import brand_img2 from './brand_img2.jpg'
import house_img_1 from './house_img_1.jpg' 
import house_img_2 from './house_img_2.jpeg' 
import house_img_3 from './house_img_3.jpeg' 
import house_img_4 from './house_img_4.jpeg' 
import house_img_5 from './house_img_5.jpeg'
import profile_img_1 from './profile_img_1.jpg'
import profile_img_2 from './profile_img_2.jpg'
import profile_img_3 from './profile_img_3.jpg'
import profile_img_4 from './profile_img_4.jpg'
import profile_img_5 from './profile_img_5.jpg'


export const assets = {
    logo,
   brand_img2,
  house_img_1,
  house_img_2,
  house_img_3,
  house_img_4,
  house_img_5,
}

export const projectsData = [
    {
        title: "Modern Family Home",
        location: "Los Angeles, CA",
        price: "$1,200,000",
        image: house_img_1
    },
    {
        title: "Luxury Villa",
        location: "Miami, FL",
        price: "$2,500,000",
        image: house_img_2
    },
    {
        title: "Downtown Apartment",
        location: "New York, NY",
        price: "$950,000",
        image: house_img_3
    },
    {
        title: "Cozy Cottage",
        location: "Nashville, TN",  
        price: "$600,000",
        image: house_img_4
    },
    {
        title: "Beachfront Condo",
        location: "San Diego, CA",
        price: "$1,800,000",
        image: house_img_5
    },
];

export const testimonialsData = [
    {
        name: "John Doe",
        title: "Bank Manager",
        image: profile_img_1,
        alt: "portrait of John Doe",
        ranting: 5,
        feedback: "This real estate service was exceptional! They helped me find my dream home quickly and effortlessly."
    },
    {
        name: "Jane Smith",
        title: "Software Engineer",
        image: profile_img_2,
        alt: "portrait of Jane Smith",
        ranting: 4,
        feedback: "Professional and knowledgeable agents. They made the buying process smooth and stress-free."
    },
    {
        name: "Mike Johnson",
        title: "Entrepreneur",
        image: profile_img_3,
        alt: "portrait of Mike Johnson",
        ranting: 5,
        feedback: "Highly recommend this real estate agency! They found me a fantastic property at a great price."
    },
];