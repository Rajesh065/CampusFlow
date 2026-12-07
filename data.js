/* CampusFlow AI - Student Platform Data */
window.CAMPUS_DATA = {
  user: { name: "Priya Sharma", email: "priya.s@college.edu", year: "3rd Year", branch: "Computer Science", gpa: 8.7, credits: 92, cgpaTarget: 9.0 },
  gpaHistory: [
    { sem: "Sem 1", gpa: 8.2 }, { sem: "Sem 2", gpa: 8.4 }, { sem: "Sem 3", gpa: 8.5 },
    { sem: "Sem 4", gpa: 8.6 }, { sem: "Sem 5", gpa: 8.7 }, { sem: "Sem 6", gpa: 8.7 }
  ],
  attendance: [
    { subject: "Data Structures", percent: 92 }, { subject: "OS", percent: 88 },
    { subject: "DBMS", percent: 95 }, { subject: "Networks", percent: 81 }, { subject: "ML", percent: 90 }
  ],
  deadlines: [
    { id:1, title:"DBMS Project Submission", course:"DBMS", due:"2025-12-12", priority:"high" },
    { id:2, title:"ML Assignment 3", course:"Machine Learning", due:"2025-12-15", priority:"medium" },
    { id:3, title:"OS Lab Report", course:"Operating Systems", due:"2025-12-18", priority:"low" },
    { id:4, title:"Networks Quiz", course:"Computer Networks", due:"2025-12-10", priority:"high" }
  ],
  timetable: [
    { day:"Mon", slots:[{time:"9:00",sub:"Data Structures",room:"B-201"},{time:"11:00",sub:"DBMS",room:"B-105"},{time:"14:00",sub:"ML Lab",room:"Lab-3"}] },
    { day:"Tue", slots:[{time:"10:00",sub:"Operating Systems",room:"A-302"},{time:"12:00",sub:"Networks",room:"B-201"}] },
    { day:"Wed", slots:[{time:"9:00",sub:"Machine Learning",room:"C-101"},{time:"11:00",sub:"Data Structures",room:"B-201"},{time:"15:00",sub:"Project Work",room:"Lab-1"}] },
    { day:"Thu", slots:[{time:"10:00",sub:"DBMS",room:"B-105"},{time:"13:00",sub:"Soft Skills",room:"Seminar Hall"}] },
    { day:"Fri", slots:[{time:"9:00",sub:"Networks",room:"B-201"},{time:"11:00",sub:"OS Lab",room:"Lab-2"},{time:"14:00",sub:"ML",room:"C-101"}] }
  ],
  notes: [
    { id:1, title:"Normalization in DBMS", subject:"DBMS", author:"Rahul K.", downloads:234, rating:4.8 },
    { id:2, title:"Process Scheduling Notes", subject:"OS", author:"Ananya M.", downloads:189, rating:4.6 },
    { id:3, title:"CNN Architecture Summary", subject:"ML", author:"Vikram S.", downloads:312, rating:4.9 },
    { id:4, title:"TCP/IP Protocol Suite", subject:"Networks", author:"Sneha R.", downloads:156, rating:4.5 },
    { id:5, title:"AVL Trees & Balancing", subject:"DSA", author:"Arjun P.", downloads:278, rating:4.7 },
    { id:6, title:"SQL Joins Cheat Sheet", subject:"DBMS", author:"Priya S.", downloads:421, rating:4.9 }
  ],
  events: [
    { id:1, title:"TechFest 2025", date:"2025-12-20", type:"Festival", location:"Main Auditorium", attendees:1200 },
    { id:2, title:"Google Cloud Study Jam", date:"2025-12-14", type:"Workshop", location:"Lab Complex", attendees:85 },
    { id:3, title:"Placement Drive - Infosys", date:"2025-12-18", type:"Placement", location:"Placement Cell", attendees:340 },
    { id:4, title:"Hackathon: Campus Solutions", date:"2025-12-22", type:"Hackathon", location:"Innovation Hub", attendees:210 },
    { id:5, title:"Mental Health Awareness Week", date:"2025-12-16", type:"Wellness", location:"Student Center", attendees:150 }
  ],
  jobs: [
    { id:1, company:"Infosys", role:"Systems Engineer", type:"Full-time", package:"4.5-6.5 LPA", deadline:"2025-12-18", eligibility:"CGPA ≥ 6.5" },
    { id:2, company:"TCS", role:"Digital Trainee", type:"Full-time", package:"3.6-7.0 LPA", deadline:"2025-12-22", eligibility:"CGPA ≥ 6.0" },
    { id:3, company:"Amazon", role:"SDE Intern", type:"Internship", package:"80k/month", deadline:"2025-12-15", eligibility:"CGPA ≥ 7.5, CSE/IT" },
    { id:4, company:"Microsoft", role:"SWE Intern", type:"Internship", package:"1.2L/month", deadline:"2025-12-28", eligibility:"CGPA ≥ 8.0" },
    { id:5, company:"Flipkart", role:"Business Analyst Intern", type:"Internship", package:"40k/month", deadline:"2025-12-20", eligibility:"Any branch, CGPA ≥ 7.0" },
    { id:6, company:"Wipro", role:"Project Engineer", type:"Full-time", package:"3.5-5.5 LPA", deadline:"2025-12-25", eligibility:"CGPA ≥ 6.0" }
  ],
  studyGroups: [
    { id:1, name:"DSA Warriors", subject:"Data Structures", members:18, next:"Tonight 8 PM" },
    { id:2, name:"ML Study Circle", subject:"Machine Learning", members:12, next:"Tomorrow 6 PM" },
    { id:3, name:"DBMS Deep Dive", subject:"DBMS", members:9, next:"Wed 7 PM" },
    { id:4, name:"Placement Prep Squad", subject:"Aptitude + Coding", members:25, next:"Daily 9 PM" }
  ],
  marketplace: [
    { id:1, title:"CLRS Algorithms (3rd Ed)", price:450, category:"Books", seller:"Amit R.", condition:"Good" },
    { id:2, title:"Scientific Calculator FX-991", price:800, category:"Gadgets", seller:"Neha K.", condition:"Like New" },
    { id:3, title:"Complete DBMS Notes (Sem 4)", price:150, category:"Notes", seller:"Rahul K.", condition:"Digital" },
    { id:4, title:"Hostel Mattress + Bed Cover", price:1200, category:"Hostel", seller:"Siddharth M.", condition:"Used" },
    { id:5, title:"Arduino Starter Kit", price:1800, category:"Gadgets", seller:"Lab Club", condition:"New" },
    { id:6, title:"Previous Year Papers (All Subjects)", price:200, category:"Notes", seller:"Final Year Batch", condition:"Digital" }
  ],
  communityPosts: [
    { id:1, author:"Rahul K.", avatar:"R", content:"Anyone has good resources for Dynamic Programming patterns? Placement season is intense!", likes:34, comments:12, time:"1h ago" },
    { id:2, author:"Ananya M.", avatar:"A", content:"Organizing a free mock interview session this Saturday. Comment if interested (max 10 slots).", likes:56, comments:23, time:"3h ago" },
    { id:3, author:"Vikram S.", avatar:"V", content:"Just got selected for Amazon internship! Happy to share my interview experience and tips.", likes:128, comments:45, time:"5h ago" },
    { id:4, author:"Sneha R.", avatar:"S", content:"Lost a blue notebook near the library. If found please DM. Contains important OS notes 🙏", likes:18, comments:7, time:"8h ago" }
  ]
};
