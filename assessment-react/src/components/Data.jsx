import React from "react";

function Data() {
  const user = {
    name: "Alex",
    role: "Engineer",
    bio: "some",
    isAvailable: true,
  };

  const arr = [
               {id: 1, title: "title1", company: "camp1", location:"Delhi", salary: 1000 , isNew: true },
               {id:2, title: "title2", company: "camp2", location:"Pune", salary: 1500 , isNew: false},
               {id:3, title: "title3", company: "camp3", location:"Banglore", salary: 2000 , isNew: true},
               {id:4, title: "title4", company: "camp4", location:"Kolkata", salary: 2500 , isNew: false}
               
];
  return (
  <>
    
    {(user.isAvailable) ? "Hiring Me" : "Not Looking"}
    
    

    
  </>
)}

export default Data;
