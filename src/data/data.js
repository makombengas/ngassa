export const navigation =[
    {
        id: 1,
        title: "Home",
        url: "/",
    },
    {
        id: 2,
        title: "About me",
        url: "#about-me",
    },
    {
        id: 3,
        title: "Works",
        url: "#works",
    },
    {
        id: 4,
        title: "Portfolio",
        url: "#portfolio",
    },
    {
        id: 5,
        title: "Projects",
        url: "#projects",
    },
    {
        id: 6,
        title: "Testimonials",
        url: "#testimonials",
       
    },
    {
        id: 7,
        title: "Contact",
        url: "#contact",
    }

]

export const aboutMe_skillsData =[
    {
        id: 1,
        title: "Branding & Design",
      
    },
    {
        id: 2,
        title: "Digital Marketing",
       
    },
    {
        id: 3,
        title: "Web Development",
       
    },
    {
        id: 4,
        title: "Product Design",
        
    },
]

export const about_content={
    title: "About Me",
    subtitle: "Professional Problem Solutions For Digital Products",
    description:"I am a frontend developer with a focus on creating engaging and user-friendly web applications. With a strong background in HTML, CSS, and JavaScript, I have a proven ability to develop dynamic and interactive interfaces.",
    iconOne:"/images/about/adobe_creative.svg",
    iconTwo:"/images/about/javascript.svg",
    iconOne_text:"experience in design",
    iconTwo_text:"Frontend Developer",    
}

export const about_contact = [
    {
        id: 1,
        title: "Email me",
        subtitle: "berlioz2001@yahoo.fr",
        image: "/images/about/email.svg",
        url: "mailto:berlioz2001@yahoo.fr",
    },
    {
        id: 2,
         title: "Make a call",
        subtitle: "017621847169",
        image: "/images/about/phone.svg",
        url: "tel:017621847169",
    }
]

export const carouselData = [
    {
        id: 0,
        title: "Product Design",
        categories: "Design",
        subtitle: "Design project from T-shirt to Flyer design",
        description: "Explore a wide range of creative solutions for visual branding and promotional materials.",
        image: "/images/projects/design/kolibrina_flyer.png",
        slug: "/projects/product-design",
        projectCategoryData:[
            {
                id: 0,
                title: "Kolibrina  Flyer ",
                subtitle: "Design project for Concert Flyer made with Adobe Indesign and Canva.",
                description: "Crafting compelling flyers that capture attention and communicate your message effectively.",
                image: "/images/projects/design/flyer_kolibrina.png",
                url: "/projects/product-design/:id",
                btn:"",
            },
            {
                id: 1,
                title: "T-shirt Design",
                subtitle: "Design Branding made with Adobe Illustrator and Canva.",
                description: "Unique and stylish T-shirt designs tailored to express brand identity and creativity.",
                image: "/images/projects/design/t_shirt.png",
                url: "/projects/product-design/:id",
                btn:"",
            },
            {
                id: 2,
                title: "Logo Design",
                subtitle: "Design Logo made with Adobe Illustrator and Canva.",
                description: "Professional logo designs that make your brand instantly recognizable and memorable.",
                image: "/images/projects/design/logo_design.png",
                url: "/projects/product-design/:id",
                btn:"",
            },
             {
                id: 3,
                title: "Diaspo Moya Flyer",
                subtitle: "Design project for NGO Flyer made with Adobe Indesign and Canva.",
                description: "Professional logo designs that make your brand instantly recognizable and memorable.",
                image: "/images/projects/design/flyer_moya.png",
                url: "/projects/product-design/:id",
                btn:"",
            }
        ]
    },
    {
        id: 1,
        title: "Web Application",
        categories: "Web development",
        subtitle: "Mobile web application design",
        description: "Design and development of responsive web applications for seamless user experience.",
        image: "/images/projects/webDev/webDev.png",
        slug: "/projects/web-application",
        projectCategoryData:[
            {
                id: 0,
                title: "KOCHEN Mobile App",
                subtitle: "A Single Page Application made with React, Framer and Tailwind.",
                description: "Optimized mobile experiences that ensure accessibility and usability across all devices.",
                image: "/images/projects/webDev/mobile_web.png",
                url: "https://gmp-kochen.netlify.app",
                 btn:"Visite the website",
            },
            {
                id: 1,
                title: "Desktop Web Application",
                subtitle: "A prototype for desktop web application design made with React, Framer and Tailwind..",
                description: "Powerful desktop web apps focused on performance, scalability, and user engagement.",
                image: "/images/projects/webDev/web.png",
                url: "https://ise-learning-project.netlify.app",
                 btn:"Visite the website",
            },
            {
                id: 2,
                title: "Bodiman web Application",
                subtitle: "A Single Page Application made with React, Framer and Tailwind.",
                description: "Custom web applications built to meet specific business needs and enhance workflows.",
                image: "/images/projects/webDev/e_book.png",
                url: "https://bodiman.netlify.app",
                 btn:"Visite the website",
            }
        ]
    },
    {
        id: 2,
        title: "Video Editing",
        categories: "Digital Marketing",
        subtitle: "Video Editing and camera setup",
        description: "Professional video editing and production services for marketing and branding purposes.",
        image: "/images/projects/marketing/marketing.png",
        slug: "/projects/video-editing",
        projectCategoryData:[
            {
                id: 0,
                title: "Kreyenbrück City - Music Video",
                subtitle: "Camera Setup and video editing, work with Adobe Premiere and Canon 5D3.",
                description: "Transforming raw footage into captivating videos that tell your brand’s story.",
                image: "/images/projects/marketing/kreyenbrück.png",
                url: "https://www.youtube.com/watch?v=p5D0abyqjrQ",
                 btn:"Watch the video",
            },
            {
                id: 1,
                title: "Ouyane Ivory coast Musician",
                subtitle: "Camera Setup, Video Editing, camera setup and video editing, work with Sony vegas pro and Canon 5D3.",
                description: "Setting up professional camera equipment to ensure high-quality video capture.",
                image: "/images/projects/marketing/ouyane.png",
                url: "https://www.youtube.com/watch?v=Xd55WInP5tM",
                btn:"Watch the video",
            },
            {
                id: 2,
                title: "Drigo Musician from Benin",
                subtitle: "Digital Marketing, Branding and video editing and camera setup, work with Sony vegas pro and Sony A7.",
                description: "Creating engaging digital content to boost online presence and brand visibility.",
                image: "/images/projects/marketing/drigo.png",
                url: "https://www.youtube.com/watch?v=r9x1Dc1Lgnc",
                btn:"Watch the video",
            }
        ]
    },
    {
        id: 3,
        title: "Wordpress",
        categories: "Frontend & Backend",
        subtitle: "Theme Development and Wordpress Plugin Development",
        description: "Custom WordPress development for themes and plugins tailored to business needs.",
        image: "/images/projects/moya/moya.png",
        slug: "/projects/wordpress",
         
        projectCategoryData:[
            {
                id: 0,
                title: "Theme Development",
                subtitle: "Theme Development with Oxygen block editor.",
                description: "Designing and building custom WordPress themes optimized for performance and UX.",
                image: "/images/projects/moya/moya.png",
                url: "https://diaspomoya.org/",
                    btn:"Visite the website",
            },
            {
                id: 1,
                title: "Wordpress Development",
                subtitle: "Theme Development with Elementor block editor.",
                description: "Creating powerful plugins to extend the functionality of your WordPress site.",
                image: "/images/projects/moya/kolibrina_web.png",
                url: "https://www.kolibrina.de/",
                    btn:"Visite the website",
            },
            {
                id: 2,
                title: "Frontend & Backend",
                subtitle: "Theme Development with Bakery block editor.",
                description: "Integrated front-end and back-end development for a seamless WordPress experience.",
                image: "/images/projects/moya/kultiwo_web.png",
                url: "https://kultiwo.de",
                btn:"Visite the website",
            }
        ]
    }
];


export const skillsData =[
    {
        id: 1,
        title: "Indesign",
        image: "/images/skills/indesign.svg",
        progress: "85"
    },
    {
        id: 2,
        title: "CSS",
        image: "/images/skills/css.svg",
        progress: "75"
    },
    {
        id: 3,
        title: "Javascript",
        image: "/images/skills/javascript_1.svg",
        progress: "65"
    },
    {
        id: 4,
        title: "Html",
        image: "/images/skills/html.svg",
        progress: "80"
    },
    {
        id: 5,
        title: "Tailwind",
        image: "/images/skills/tailwind.svg", 
        progress: "70"  
    },
    {
        id: 6,
        title: "React",
        image: "/images/skills/react.svg",
        progress: "60"
    },
    {
        id: 7,
        title: "Framer",
        image: "/images/skills/framer.svg",
        progress: "50"
    },
    {
        id: 8,
        title: "Wordpress",
        image: "/images/skills/wordpress.svg",
        progress: "70"
    },
    {
        id: 9,
        title: "PHP",
        image: "/images/skills/php.svg",
        progress: "50"

    },
    {
        id: 10,
        title: "Figma",
        image: "/images/skills/figma.svg",
        progress: "60"

    }
]