import React from 'react'
import Card from './cards';

const App = () => {
  const professionals = [
{
name: "Alex Morgan",
availability: "Available",
charges: "$20/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Alex",
title: "SDE",
agency: "Freelancer",
majorSkills: ["JavaScript","React","Node"],
shortDescription: "Frontend developer building responsive web applications."
},

{
name: "Riya Sharma",
availability: "Available",
charges: "$22/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Riya",
title: "Data Analyst",
agency: "Insight Analytics",
majorSkills: ["Python","SQL","Power BI"],
shortDescription: "Data analyst focused on dashboards and business insights."
},

{
name: "David Lee",
availability: "Not Available",
charges: "$30/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=David",
title: "Machine Learning Engineer",
agency: "AI Labs",
majorSkills: ["Python","TensorFlow","ML"],
shortDescription: "Builds predictive models and machine learning pipelines."
},

{
name: "Meera Kapoor",
availability: "Available",
charges: "$18/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Meera",
title: "UI UX Designer",
agency: "Freelancer",
majorSkills: ["Figma","Wireframes","UX Research"],
shortDescription: "Designs modern user interfaces and design systems."
},

{
name: "John Carter",
availability: "Available",
charges: "$28/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=John",
title: "Backend Developer",
agency: "DevCore",
majorSkills: ["Node","Express","MongoDB"],
shortDescription: "Builds scalable backend APIs and microservices."
},

{
name: "Ankit Verma",
availability: "Available",
charges: "$16/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Ankit",
title: "Frontend Developer",
agency: "Freelancer",
majorSkills: ["HTML","CSS","React"],
shortDescription: "Creates fast and responsive websites."
},

{
name: "Sara Khan",
availability: "Not Available",
charges: "$24/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Sara",
title: "Product Manager",
agency: "TechBridge",
majorSkills: ["Agile","Product Strategy","Analytics"],
shortDescription: "Manages product lifecycle from idea to launch."
},

{
name: "Michael Scott",
availability: "Available",
charges: "$19/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Michael",
title: "QA Engineer",
agency: "QualityWorks",
majorSkills: ["Testing","Automation","Cypress"],
shortDescription: "Ensures product reliability with automated testing."
},

{
name: "Aisha Patel",
availability: "Available",
charges: "$26/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Aisha",
title: "Cloud Engineer",
agency: "Cloudify",
majorSkills: ["AWS","Docker","Kubernetes"],
shortDescription: "Deploys scalable cloud infrastructure."
},

{
name: "Rahul Singh",
availability: "Available",
charges: "$17/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Rahul",
title: "Mobile Developer",
agency: "Freelancer",
majorSkills: ["Flutter","Dart","Firebase"],
shortDescription: "Builds cross platform mobile applications."
},

{
name: "Emily Stone",
availability: "Available",
charges: "$29/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Emily",
title: "DevOps Engineer",
agency: "OpsHub",
majorSkills: ["CI/CD","Docker","Linux"],
shortDescription: "Automates deployment pipelines."
},

{
name: "Arjun Mehta",
availability: "Available",
charges: "$21/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Arjun",
title: "Full Stack Developer",
agency: "Freelancer",
majorSkills: ["React","Node","PostgreSQL"],
shortDescription: "Develops end to end web platforms."
},

{
name: "Nina Roy",
availability: "Not Available",
charges: "$23/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Nina",
title: "SEO Specialist",
agency: "GrowthRank",
majorSkills: ["SEO","Keyword Research","Analytics"],
shortDescription: "Improves website search rankings."
},

{
name: "Daniel Park",
availability: "Available",
charges: "$27/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Daniel",
title: "Blockchain Developer",
agency: "CryptoLabs",
majorSkills: ["Solidity","Ethereum","Web3"],
shortDescription: "Develops decentralized applications."
},

{
name: "Priya Nair",
availability: "Available",
charges: "$20/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Priya",
title: "Content Strategist",
agency: "Freelancer",
majorSkills: ["Content","Marketing","SEO"],
shortDescription: "Creates digital content strategies."
},

{
name: "Lucas Brown",
availability: "Available",
charges: "$25/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Lucas",
title: "Cybersecurity Analyst",
agency: "SecureTech",
majorSkills: ["Security","PenTesting","Network"],
shortDescription: "Protects systems from vulnerabilities."
},

{
name: "Simran Kaur",
availability: "Available",
charges: "$18/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Simran",
title: "Graphic Designer",
agency: "Freelancer",
majorSkills: ["Photoshop","Illustrator","Branding"],
shortDescription: "Creates branding and marketing visuals."
},

{
name: "Kevin White",
availability: "Not Available",
charges: "$32/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Kevin",
title: "AI Engineer",
agency: "DeepMind Labs",
majorSkills: ["AI","Python","NLP"],
shortDescription: "Develops intelligent AI applications."
},

{
name: "Tanya Gupta",
availability: "Available",
charges: "$19/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Tanya",
title: "Marketing Analyst",
agency: "MarketPulse",
majorSkills: ["Analytics","Marketing","SQL"],
shortDescription: "Analyzes marketing campaign performance."
},

{
name: "Chris Evans",
availability: "Available",
charges: "$24/hr",
profileImg: "https://api.dicebear.com/7.x/adventurer/svg?seed=Chris",
title: "Software Tester",
agency: "Freelancer",
majorSkills: ["Manual Testing","Automation","Selenium"],
shortDescription: "Ensures application quality through testing."
}
];
  return (
     <div className='parent'>
      {professionals.map(function (elem, idx) {
        return <div key={idx}>
          <Card name={elem.name} availability={elem.availability} charges={elem.charges} profileImg={elem.profileImg} title={elem.title} agency={elem.agency} majorSkills={elem.majorSkills} shortDescription={elem.shortDescription} />
        </div>
      })}
    </div>
  )
}

export default App
