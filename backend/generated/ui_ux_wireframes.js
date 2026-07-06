// Wireframe for Home Page Design
const homePageWireframe = {
    header: "Home Header",
    navigationBar: [
        { title: "Home", link: "/" },
        { title: "About Us", link: "/about/" },
        { title: "Contact Us", link: "/contact/" }
    ],
    mainContentArea: [{
        headerText: "Blog Post Title Here",
        authorName: "<NAME>",
        publishedDate: "Januener 1, 2022"
    },], // Array of blog posts represented as objects with title, author name and publication date. More articles can be added to the array based on requirements.
    footer: {
        copyrightText: "(C) Copyright 2022",
        socialLinks: [
            { type: "facebook", link: "https://www.facebook.com/mycompany" },
            { type: "twitter", link: "https://www.twitter.com/mycompany" },
            // Add more links as needed... 
        ]        
    }  
};
console.log(homePageWireframe);