// Define the scope and features of our vlog app
const VLOG_APP = {
  TYPE: "Vlogging App", // The type or purpose of this application is to create, share, and discover personalized videos called 'vlogs' where users can document their daily lives. Our aim is to make it easy for people to express themselves through video storytelling while creating a sense of community among vloggers worldwide
  
  DESCRIPTION: "Our Vlogging app allows individuals from all over the globe, irrespective of language barriers or time zones, an opportunity to share their stories and experiences with others. It encourages creativity in storytelling while providing users a platform for self-expression through video content.",
  
  CREATION: { // The type of vlogs that can be created by the user on our app includes personalized videos which encapsulate daily life experiences, travel diaries or journeys, lifestyle updates, cooking and recipe sharing sessions among others. These are meant to provide a glimpse into their lives
      ALLOWED_CONTENT: ["Personal stories", "Travel documentaries", "Lifestyle videos", "Cooking tutorials"], // Allowed content for creation of vlogs on our app which users can choose from, based on personal interest and creativity. The goal is to provide a variety of choices while maintaining the scope in line with daily life experiences
      ALLOWED_LENGTH: { // Length limitations set upon video recordings that ensure they are concise enough for viewers not just read through but also watch them attentively, keeping their content accessible and engaging. 5-minute limit per vlog has been decided based on average attention span of users
        SHORT_VIDEO: { // Short videos would ideally be around the length mentioned above which can capture a moment or an experience effectively without feeling rushed or overly long for viewers to watch comfortably. Typical format is 16-30 fps (frames per second) with resolution standard being either Full HD, FHD and Ultra HD depending on user preference
          DURATION_MS: "5000", // In milliseconds
          RESOLUTIONS: ["Full HD", "FHD"]
        },
        LONG_VIDEO: {  // Longer videos that might span across multiple days or more extensive experiences, still within the duration limit and with user's convenience in mind. These can be akin to week-long travel diaries of sorts as they would provide comprehensive views into users’ lives
          DURATION_MS: "30000", // In milliseconds (around 5 minutes)
        }
      },
    },
   },
     SHAREABLE: { // Our app will allow for easy sharing of videos across social media platforms, enabling users to extend their reach beyond the confines of our application and connect with a broader audience. SocialShare is used as an API wrapper that facilitates this feature 
      SOCIAL_PLATFORMS: ["Twitter", "Facebook", "Instagram"], // The social media platforms where users will be able to share their vlogs, enabling them connect with a larger and more diverse audience. Each platform has its own unique interface for sharing content via direct links or using native app functionalities
      SOCIAL_SHARE: { 
        FACEBOOK: "FBShareSDK", // SDK used by Facebook to facilitate easy share of videos on their platform directly from our application, reducing user effort and streamlining the process for sharing content. This tool simplifies integration between platforms while ensuring proper format preservation during video transferring 
        FACEBOOK_MESSENGER: "FbMessengerShare", // Messaging feature on Facebook that users can opt to share videos directly with their friends and family members through Messenger, providing them a personal touch in the process of sharing content. This adds an interactive element for our app as it fosters real-time connections among vloggers
        INSTAGRAM: "InstaShareAPI", // The API used by Instagram to facilitate easy share of videos on their platform directly from our application, simplifying and streamlining the process. This tool helps in promoting a more visual form of storytelling while also adding an element of user-friendly interaction
        TWITTER: "TwitterShareSDK" // SDK used by Twitter to facilitate easy share of videos on their platform directly from our application, reducing effort for users and ensuring proper format preservation. This tool simplifies integration between platforms while keeping the shared content engaging 
      },
    },
   PROFILE: { // User profiles allow creators to showcase themselves as personal brands within a vlogging context on their own terms with full control over how they wish to present, along with features such as followers and friends lists. Here users can share not just videos but also images related to themes or styles in which the user primarily creates content
      PROFILE_CREATION: {  // The process of creating a profile wherein personal branding is crucial aspect that helps creators establish their presence within vlogging community while fostering connections with like-minded individuals. Users can choose from 'Creator', 'Amateur' and 'Professional' categories based on level or style they wish to portray
        CATEGORIES: ["Creator", "Amateur", "Professional"], // Allows users categorization of themselves into a more defined scope which helps viewers in understanding the user as well what kind of content one can expect from them. This also enables better targeted discoverability within our platform
        PROFILE_DETAILS: {  // Profile details that include basic personal information, biography and contact option for further communication between users on a more professional level if desired by both parties involved in sharing video interactions such as likes or comments etc. This allows building of stronger connections while providing transparency about the user's identity
          FULL_NAME: "John Doe", // User name used to identify themself within our platform and among their viewers, it is always advised by us that users opt for a unique and memorable username which reflects their personal branding as well. This information becomes critical in establishing an identity while promoting content on other social media platforms 
          BIO: "Passionate about vlogging & sharing my daily adventures with you all!", // Brief description used by users to give insight into what they do, why and how their created videos are a part of it. This helps in giving context behind the user's creations as well as acting as an additional promotional tool for attracting viewers towards each piece
          CONTACT: "johndoe@email.com", // Email address provided by users which acts as direct point of contact, encouraging potential connections while also allowing them to receive feedback and communication from their community at large in a more personalized manner 
        },
      }
    },
};