import React from 'react'
import Card from './components/Card'
import { User } from 'lucide-react'


const App = () => {
const jobOpenings = [
  {
    brandLogo: "/logos/google.png",
    companyName: "Google",
    dayPosted: "2 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$145,000/year",
    location: "Mumbai, India"
  },
  {
    brandLogo: "/logos/microsoft.png",
    companyName: "Microsoft",
    dayPosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$130,000/year",
    location: "Mumbai, India"
  },
  {
    brandLogo: "/logos/amazon.png",
    companyName: "Amazon",
    dayPosted: "1 day ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$170,000/year",
    location: "Mumbai, India"
  },
  {
    brandLogo: "/logos/apple.png",
    companyName: "Apple",
    dayPosted: "3 days ago",
    post: "iOS Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$185,000/year",
    location: "Mumbai, India"
  },
  {
    brandLogo: "/logos/meta.png",
    companyName: "Meta",
    dayPosted: "7 days ago",
    post: "Full Stack Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$165,000/year",
    location: "Mumbai, India"
  },
  {
    brandLogo: "/logos/netflix.png",
    companyName: "Netflix",
    dayPosted: "4 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$210,000/year",
    location: "Mumbai, India"
  },
  {
    brandLogo: "/logos/nvidia.png",
    companyName: "NVIDIA",
    dayPosted: "10 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$195,000/year",
    location: "Mumbai, India"
  },
  {
    brandLogo: "/logos/adobe.png",
    companyName: "Adobe",
    dayPosted: "6 days ago",
    post: "UI/UX Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$95,000/year",
    location: "Mumbai, India"
  },
  {
    brandLogo: "/logos/salesforce.png",
    companyName: "Salesforce",
    dayPosted: "8 days ago",
    post: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$175,000/year",
    location: "Mumbai, India"
  },
  {
    brandLogo: "/logos/oracle.png",
    companyName: "Oracle",
    dayPosted: "9 days ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$120,000/year",
    location: "Mumbai, India"
  }
];
console.log(jobOpenings);
  return (
    <div className='parent'>
      {jobOpenings.map(function(elem,idx){
        return <div key={idx}><Card company={elem.companyName} dayposted={elem.dayPosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} brandlogo={elem.brandLogo}/> </div>
      })}
    </div>
    
  )
}

export default App
