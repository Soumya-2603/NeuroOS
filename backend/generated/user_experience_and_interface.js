/*** Note that a real UI/UX design is typically done using prototypal frameworks like React, Angular or Vue combined with CSS for styling which this basic representation doesn't cover but can be used as starting point ***/

// Simple User Interface (UI) code structure in JavaScript and HTML 
document.addEventListener("DOMContentLoaded", function(event){
    createUserInterface(); // Call the UI creation method after DOM is fully loaded for better UX performance  
});

function createUserInterface(){
    
    const header = document.createElement('header');
    window.onload=createHeaderUI; 

    function createHeaderUI() {        
        const heading = document.createElement('h1');
        heading.textContent = 'Welcome to Our Platform!'; // Adding the title for better UX clarity of purpose    
        header.appendChild(heading);      
         
        const navbarLinks = []; 
        ['Home', 'About Us', 'Services', 'Contact'].forEach((linkText) => {            
            let linkElement = document.createElement('a');                  
            linkElement.textContent = `${linkText}`; // Adding the links with meaningful text for user navigation        
            navbarLinks.push(linkElement); 
        });             
         
        const ulWrapper = document.createElement('ul');     
        let counter=0;                  
        navbarLinks.forEach((navbarItem)=>{               
            let liElement = document.createElement('li');              
            let anchorTag = document.createElement('a');            
            anchorTag.setAttribute("href", "#"); // Linking the UL to self for better user experience 
            if(counter==0){                   
                anchorTag.textContent=navbarItem;    
            }else{              
                let dummyText = document.createTextNode('');  
                liElement.appendChild(dummyText);             
                liElement.appendChild(anchorTag);            
            }          
        });      
         
        ulWrapper.appendChild(liElement); 
        
        header.appendChild(ulWrapper);               // Adding the navbar to our Header UI element for user navigation ease  
                    
        document.body.prepend(header);    // Prepending UL inside body tag for better visibility and accessibility     
    }          
}