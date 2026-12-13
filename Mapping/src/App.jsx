import React from 'react'
import Card from './components/Card'

const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://images.seeklogo.com/logo-png/26/2/google-2015-logo-png_seeklogo-268116.png",
    company: "Google",
    datePosted: "5 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$42/hour",
    location: "Bengaluru, India",
  },
  {
    brandLogo: "https://images.seeklogo.com/logo-png/40/2/amazon-icon-logo-png_seeklogo-405254.png",
    company: "Amazon",
    datePosted: "1 week ago",
    post: "Data Scientist",
    tag1: "Full Time",
    tag2: "Entry Level",
    pay: "$38/hour",
    location: "Hyderabad, India",
  },
  {
    brandLogo: "https://images.seeklogo.com/logo-png/42/1/meta-icon-new-facebook-2021-logo-png_seeklogo-424014.png",
    company: "Meta",
    datePosted: "3 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "Mumbai, India",
  },
  {
    brandLogo: "https://images.seeklogo.com/logo-png/27/2/apple-logo-png_seeklogo-272825.png",
    company: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$48/hour",
    location: "Bengaluru, India",
  },
  {
    brandLogo: "https://images.seeklogo.com/logo-png/31/1/netflix-n-logo-png_seeklogo-318950.png",
    company: "Netflix",
    datePosted: "10 days ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hour",
    location: "Remote, India",
  },
  {
    brandLogo: "https://images.seeklogo.com/logo-png/25/2/microsoft-logo-png_seeklogo-258454.png",
    company: "Microsoft",
    datePosted: "4 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$40/hour",
    location: "Hyderabad, India",
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    company: "NVIDIA",
    datePosted: "3 weeks ago",
    post: "ML Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$52/hour",
    location: "Pune, India",
  },
  {
    brandLogo: "",
    company: "Adobe",
    datePosted: "6 days ago",
    post: "Frontend Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$35/hour",
    location: "Noida, India",
  },
  {
    brandLogo: "",
    company: "Salesforce",
    datePosted: "2 weeks ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$44/hour",
    location: "Bengaluru, India",
  },
  {
    brandLogo: "",
    company: "Oracle",
    datePosted: "10 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$50/hour",
    location: "Hyderabad, India",
  },
];

  console.log(jobOpenings)

  return (
    <div className='w-full bg-black flex flex-wrap'>
      {jobOpenings.map(function(elem,idx){

        return <div key={idx}>
          <Card company={elem.company} brandLogo={elem.brandLogo} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} datePosted={elem.datePosted} post={elem.post} location={elem.location} />
        </div>
      })}
    </div>
  )
}

export default App