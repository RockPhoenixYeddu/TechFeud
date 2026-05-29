const GAME_CONTENT = [
    {
        question: "Common programming languages for beginners...",
        answers: [
            { text: "Python", points: 40 },
            { text: "Java", points: 35 },
            { text: "C++", points: 30 },
            { text: "C", points: 25 },
            { text: "HTML/CSS", points: 20 },
            { text: "JavaScript", points: 15 },
            { text: "SQL", points: 10 },
            { text: "Ruby", points: 5 }
        ]
    },
    {
        question: "Things that distract you while studying...",
        answers: [
            { text: "Smartphone/Mobile", points: 40 },
            { text: "Social Media", points: 35 },
            { text: "Sleep/Napping", points: 30 },
            { text: "Friends", points: 25 },
            { text: "YouTube/Netflix/Movies", points: 20 },
            { text: "Food/Snacks", points: 15 },
            { text: "Noise", points: 10 },
            { text: "Daydreaming/Zoning out", points: 5 }
        ]
    },
    {
        question: "Common reasons a laptop hangs or lags...",
        answers: [
            { text: "Too many Chrome tabs", points: 40 },
            { text: "Low RAM", points: 35 },
            { text: "Overheating", points: 30 },
            { text: "Virus/Malware", points: 25 },
            { text: "Full Storage", points: 20 },
            { text: "Background Apps", points: 15 },
            { text: "Old Hardware", points: 10 },
            { text: "Windows Update", points: 5 }
        ]
    },
    {
        question: "Most used keyboard shortcuts...",
        answers: [
            { text: "Ctrl + C (Copy)", points: 40 },
            { text: "Ctrl + V (Paste)", points: 35 },
            { text: "Ctrl + Z (Undo)", points: 30 },
            { text: "Ctrl + S (Save)", points: 25 },
            { text: "Alt + Tab (Switch)", points: 20 },
            { text: "Ctrl + F (Find)", points: 15 },
            { text: "ALt + F4 (shut down)", points: 10 },
            { text: "Ctrl + Alt + Del", points: 5 }
        ]
    },
    {
        question: "Things found in a CS student's bag...",
        answers: [
            { text: "Laptop", points: 40 },
            { text: "Charger", points: 35 },
            { text: "Earphones/Headphones", points: 30 },
            { text: "Notebook/Books (rarely)", points: 25 },
            { text: "Pen/Stationary", points: 20 },
            { text: "WaterBottle", points: 15 },
            { text: "Power Bank", points: 10 },
            { text: "USB Drive", points: 5 }
        ]
    },
    {
        question: "What to do when the Internet is down...",
        answers: [
            { text: "Check WiFi Router", points: 40 },
            { text: "Restart Mobile Data", points: 35 },
            { text: "LAN Cable/Wire", points: 30 },
            { text: "Turn on Airplane Mode and Off", points: 25 },
            { text: "Contact ISP/Provider", points: 20 },
            { text: "Check Signal Strength", points: 15 },
            { text: "Go Outside", points: 10 },
            { text: "IP Settings", points: 5 }
        ]
    },
    {
        question: "Popular social media for tech updates...",
        answers: [
            { text: "LinkedIn", points: 40 },
            { text: "Twitter / X", points: 35 },
            { text: "Reddit", points: 30 },
            { text: "YouTube", points: 25 },
            { text: "GitHub", points: 20 },
            { text: "Instagram", points: 15 },
            { text: "Telegram", points: 10 },
            { text: "Discord", points: 5 }
        ]
    },
    {
        question: "Items on a coder's desk...",
        answers: [
            { text: "Laptop", points: 40 },
            { text: "Coffee Mug", points: 35 },
            { text: "Keyboard/Mouse", points: 30 },
            { text: "Phone", points: 25 },
            { text: "Monitor", points: 20 },
            { text: "Sticky Notes", points: 15 },
            { text: "Snacks", points: 10 },
            { text: "Specs/Glasses", points: 5 }
        ]
    },
    {
        question: "We love ChatGPT Because it...",
        answers: [
            { text: "Fixes bugs", points: 40 },
            { text: "Explains code", points: 35 },
            { text: "Writes emails", points: 30 },
            { text: "Generates ideas", points: 25 },
            { text: "Saves time", points: 20 },
            { text: "Is Free to use", points: 15 },
            { text: "Summarizes text", points: 10 },
            { text: "Quick answers", points: 5 }
        ]
    },
    // {
    //     question: "Common tech interview rounds...",
    //     answers: [
    //         { text: "Aptitude Test", points: 40 },
    //         { text: "Coding Round", points: 35 },
    //         { text: "Technical Interview 1", points: 30 },
    //         { text: "HR Round", points: 25 },
    //         { text: "Group Discussion", points: 20 },
    //         { text: "Technical Interview 2", points: 15 },
    //         { text: "System Design", points: 10 },
    //         { text: "Managerial Round", points: 5 }
    //     ]
    // },
    {
        question: "Popular laptop brands for students...",
        answers: [
            { text: "HP", points: 40 },
            { text: "Dell", points: 35 },
            { text: "Lenovo", points: 30 },
            { text: "ASUS", points: 25 },
            { text: "Apple", points: 20 },
            { text: "Acer", points: 15 },
            { text: "MSI", points: 10 },
            { text: "Samsung", points: 5 }
        ]
    },
    {
        question: "Common file extensions we use...",
        answers: [
            { text: ".pdf", points: 40 },
            { text: ".docx", points: 35 },
            { text: ".jpg / .png", points: 30 },
            { text: ".mp4", points: 25 },
            { text: ".zip", points: 20 },
            { text: ".py", points: 15 },
            { text: ".exe", points: 10 },
            { text: ".cpp", points: 5 }
        ]
    },
    {
        question: "Where to save your projects...",
        answers: [
            { text: "GitHub", points: 40 },
            { text: "Google Drive", points: 35 },
            { text: "Hard Drive", points: 30 },
            { text: "Laptop SSD", points: 25 },
            { text: "Pen Drive", points: 20 },
            { text: "OneDrive", points: 15 },
            { text: "Cloud Storage", points: 10 },
            { text: "Desktop Folder", points: 5 }
        ]
    },
    {
        question: "Things that trigger a developer...",
        answers: [
            { text: "Light Mode", points: 40 },
            { text: "Slow Internet", points: 35 },
            { text: "Unclear errors", points: 30 },
            { text: "Missing semicolon", points: 25 },
            { text: "No documentation", points: 20 },
            { text: "Meetings", points: 15 },
            { text: "Legacy code", points: 10 },
            { text: "Indentation errors", points: 5 }
        ]
    },
    {
        question: "CS students' favorite hobbies...",
        answers: [
            { text: "Gaming", points: 40 },
            { text: "Watching Movies", points: 35 },
            { text: "Listening to Music", points: 30 },
            { text: "Sleeping", points: 25 },
            { text: "Scrolling Reels", points: 20 },
            { text: "Coding Side Projects", points: 15 },
            { text: "Eating Out", points: 10 },
            { text: "Travelling", points: 5 }
        ]
    },
    {
        question: "Common components of a PC...",
        answers: [
            { text: "CPU", points: 40 },
            { text: "RAM", points: 35 },
            { text: "Monitor", points: 30 },
            { text: "Keyboard", points: 25 },
            { text: "Motherboard", points: 20 },
            { text: "GPU", points: 15 },
            { text: "SSD", points: 10 },
            { text: "Power Supply", points: 5 }
        ]
    },
    {
        question: "Popular mobile apps for students...",
        answers: [
            { text: "WhatsApp", points: 40 },
            { text: "Instagram", points: 35 },
            { text: "YouTube", points: 30 },
            { text: "LinkedIn", points: 25 },
            { text: "Spotify", points: 20 },
            { text: "ChatGPT", points: 15 },
            { text: "Telegram", points: 10 },
            { text: "Snapchat", points: 5 }
        ]
    },
    {
        question: "Popular Operating Systems...",
        answers: [
            { text: "Windows 11", points: 40 },
            { text: "Android", points: 35 },
            { text: "iOS", points: 30 },
            { text: "macOS", points: 25 },
            { text: "Ubuntu", points: 20 },
            { text: "Kali Linux", points: 15 },
            { text: "Windows 10", points: 10 },
            { text: "Fedora", points: 5 }
        ]
    },
    {
        question: "Reasons for choosing Computer Science...",
        answers: [
            { text: "High Salary", points: 40 },
            { text: "Love for Computers/Curiosity", points: 35 },
            { text: "Career Growth", points: 30 },
            { text: "Innovation", points: 25 },
            { text: "Parents' Choice/Force", points: 20 },
            { text: "Work from Home", points: 15 },
            { text: "Gaming Interest", points: 10 },
            { text: "Trend", points: 5 }
        ]
    },
    {
        question: "Popular tech career paths...",
        answers: [
            { text: "Web Developer", points: 40 },
            { text: "Software Engineer", points: 35 },
            { text: "Data Scientist", points: 30 },
            { text: "App Developer", points: 25 },
            { text: "Cybersecurity Analyst", points: 20 },
            { text: "UI/UX Designer", points: 15 },
            { text: "AI/ML Engineer", points: 10 },
            { text: "DevOps Engineer", points: 5 }
        ]
    },
    {
        question: "Things found in a computer lab...",
        answers: [
            { text: "Desktop PCs/Computers/Laptops", points: 40 },
            { text: "LAN Cables", points: 35 },
            { text: "Chairs", points: 30 },
            { text: "Whiteboard/Blackboard", points: 25 },
            { text: "Projector", points: 20 },
            { text: "AC", points: 15 },
            { text: "Dust", points: 10 },
            { text: "UPS", points: 5 }
        ]
    },
    {
        question: "Common mouse actions...",
        answers: [
            { text: "Left Click", points: 40 },
            { text: "Right Click", points: 35 },
            { text: "Scroll", points: 30 },
            { text: "Double Click", points: 25 },
            { text: "Drag", points: 20 },
            { text: "Middle Click", points: 15 },
            { text: "Hover", points: 10 },
            { text: "Select", points: 5 }
        ]
    },
    // {
    //     question: "What students search on Google...",
    //     answers: [
    //         { text: "Error Fixes", points: 40 },
    //         { text: "Project Topics", points: 35 },
    //         { text: "Exam Notes", points: 30 },
    //         { text: "Tech Reviews", points: 25 },
    //         { text: "Free Courses", points: 20 },
    //         { text: "Job Openings", points: 15 },
    //         { text: "Memes", points: 10 },
    //         { text: "Coding Tutorials", points: 5 }
    //     ]
    // },
    {
        question: "Famous tech billionaires...",
        answers: [
            { text: "Elon Musk", points: 40 },
            { text: "Bill Gates", points: 35 },
            { text: "Steve Jobs", points: 30 },
            { text: "Mark Zuckerberg", points: 25 },
            { text: "Sundar Pichai", points: 20 },
            { text: "Jeff Bezos", points: 15 },
            { text: "Satya Nadella", points: 10 },
            { text: "Sam Altman", points: 5 }
        ]
    },
    {
        question: "Common reasons to skip class...",
        answers: [
            { text: "Slept Late", points: 40 },
            { text: "Boring Lecture", points: 35 },
            { text: "Proxy is possible", points: 30 },
            { text: "Completing Project", points: 25 },
            { text: "Rainy Day", points: 20 },
            { text: "Group Outing", points: 15 },
            { text: "Self-Study", points: 10 },
            { text: "Too Tired", points: 5 }
        ]
    },
    {
        question: "Skills students put on resumes...",
        answers: [
            { text: "Python", points: 40 },
            { text: "Java", points: 35 },
            { text: "C++", points: 30 },
            { text: "SQL", points: 25 },
            { text: "Teamwork", points: 20 },
            { text: "Leadership", points: 15 },
            { text: "DSA", points: 10 },
            { text: "Communication", points: 5 }
        ]
    },
    {
        question: "Things that make a gamer happy...",
        answers: [
            { text: "High FPS", points: 40 },
            { text: "Low Ping", points: 35 },
            { text: "New GPU", points: 30 },
            { text: "Fast Internet", points: 25 },
            { text: "Win Streak", points: 20 },
            { text: "RGB Lights", points: 15 },
            { text: "New Game", points: 10 },
            { text: "Good Headset", points: 5 }
        ]
    },
    {
        question: "Popular web browsers...",
        answers: [
            { text: "Google Chrome", points: 40 },
            { text: "Brave", points: 35 },
            { text: "Microsoft Edge", points: 30 },
            { text: "Safari", points: 25 },
            { text: "Firefox", points: 20 },
            { text: "Opera", points: 15 },
            { text: "DuckDuckGo", points: 10 },
            { text: "Vivaldi", points: 5 }
        ]
    },
    {
        question: "Common networking terms students know...",
        answers: [
            { text: "IP Address", points: 40 },
            { text: "Router", points: 35 },
            { text: "WiFi", points: 30 },
            { text: "Protocol", points: 25 },
            { text: "DNS", points: 20 },
            { text: "HTTP / HTTPS", points: 15 },
            { text: "Firewall", points: 10 },
            { text: "LAN", points: 5 }
        ]
    },
    {
        question: "Popular storage types...",
        answers: [
            { text: "SSD", points: 40 },
            { text: "HDD", points: 35 },
            { text: "Cloud Storage", points: 30 },
            { text: "Google Drive", points: 25 },
            { text: "Pen Drive", points: 20 },
            { text: "SD Card", points: 15 },
            { text: "RAM", points: 10 },
            { text: "External Disk", points: 5 }
        ]
    },
    {
        question: "Tech issues parents ask you to fix...",
        answers: [
            { text: "WiFi not connecting", points: 40 },
            { text: "Phone hanging", points: 35 },
            { text: "Forgot Password", points: 30 },
            { text: "Printer Problems", points: 25 },
            { text: "Slow Internet", points: 20 },
            { text: "App not opening", points: 15 },
            { text: "TV Settings", points: 10 },
            { text: "Deleting Photos", points: 5 }
        ]
    },
    {
        question: "Things students do in the canteen...",
        answers: [
            { text: "Eating Food", points: 40 },
            { text: "Chilling with Friends", points: 35 },
            { text: "Completing Assignments", points: 30 },
            { text: "Using WiFi", points: 25 },
            { text: "Discussing Exams", points: 20 },
            { text: "Charging Phone", points: 15 },
            { text: "Waiting for Class", points: 10 },
            { text: "Gossiping", points: 5 }
        ]
    },
    {
        question: "Common programming symbols...",
        answers: [
            { text: "Semicolon ;", points: 40 },
            { text: "Equals =", points: 35 },
            { text: "Brackets { }", points: 30 },
            { text: "Plus +", points: 25 },
            { text: "Quotes \" \"", points: 20 },
            { text: "Asterisk *", points: 15 },
            { text: "Parentheses ( )", points: 10 },
            { text: "Dot .", points: 5 }
        ]
    },
    {
        question: "Hardware students want to upgrade...",
        answers: [
            { text: "RAM", points: 40 },
            { text: "SSD", points: 35 },
            { text: "Graphics Card", points: 30 },
            { text: "Processor", points: 25 },
            { text: "Battery", points: 20 },
            { text: "Monitor", points: 15 },
            { text: "Mouse", points: 10 },
            { text: "Keyboard", points: 5 }
        ]
    },
    {
        question: "Common error codes or messages...",
        answers: [
            { text: "404 Not Found", points: 40 },
            { text: "Syntax Error", points: 35 },
            { text: "Null Pointer", points: 30 },
            { text: "Access Denied", points: 25 },
            { text: "System Overload", points: 20 },
            { text: "File Not Found", points: 15 },
            { text: "Timed Out", points: 10 },
            { text: "Internal Server Error", points: 5 }
        ]
    },
    {
        question: "Subjects in 2nd or 3rd year CS...",
        answers: [
            { text: "Data Structures", points: 40 },
            { text: "Operating Systems", points: 35 },
            { text: "DBMS", points: 30 },
            { text: "Computer Networks", points: 25 },
            { text: "Algorithms", points: 20 },
            { text: "Soft. Engineering", points: 15 },
            { text: "Theory of Comp.", points: 10 },
            { text: "Cyber Security", points: 5 }
        ]
    },
    {
        question: "Apps used for online classes/meetings...",
        answers: [
            { text: "Zoom", points: 40 },
            { text: "Google Meet", points: 35 },
            { text: "MS Teams", points: 30 },
            { text: "WhatsApp", points: 25 },
            { text: "Discord", points: 20 },
            { text: "Webex", points: 15 },
            { text: "Skype", points: 10 },
            { text: "Telegram", points: 5 }
        ]
    },
    {
        question: "What to do before a tech interview...",
        answers: [
            { text: "Revise DSA", points: 40 },
            { text: "Check Resume", points: 35 },
            { text: "Practice Intro", points: 30 },
            { text: "Charge Laptop", points: 25 },
            { text: "Test Mic/Cam", points: 20 },
            { text: "Drink Water", points: 15 },
            { text: "Dress Well", points: 10 },
            { text: "Research Company", points: 5 }
        ]
    },
    {
        question: "Why we hate Windows updates...",
        answers: [
            { text: "Takes too long", points: 40 },
            { text: "Restarts suddenly", points: 35 },
            { text: "New Bugs", points: 30 },
            { text: "Slows down PC", points: 25 },
            { text: "Changes Settings", points: 20 },
            { text: "Storage Full", points: 15 },
            { text: "Internet usage", points: 10 },
            { text: "Forced", points: 5 }
        ]
    },
    {
        question: "Popular coding platforms...",
        answers: [
            { text: "LeetCode", points: 40 },
            { text: "GitHub", points: 35 },
            { text: "HackerRank", points: 30 },
            { text: "GeeksforGeeks", points: 25 },
            { text: "CodeChef", points: 20 },
            { text: "Stack Overflow", points: 15 },
            { text: "Codeforces", points: 10 },
            { text: "W3Schools", points: 5 }
        ]
    },
    {
        question: "Major tech cities in India...",
        answers: [
            { text: "Bangalore", points: 40 },
            { text: "Hyderabad", points: 35 },
            { text: "Pune", points: 30 },
            { text: "Gurgaon", points: 25 },
            { text: "Noida", points: 20 },
            { text: "Chennai", points: 15 },
            { text: "Mumbai", points: 10 },
            { text: "Kolkata", points: 5 }
        ]
    },
    {
        question: "Common reasons for phone battery drain...",
        answers: [
            { text: "High Brightness", points: 40 },
            { text: "Gaming", points: 35 },
            { text: "GPS / Location", points: 30 },
            { text: "Background Apps", points: 25 },
            { text: "Video Streaming", points: 20 },
            { text: "Hotspot", points: 15 },
            { text: "Mobile Data", points: 10 },
            { text: "Bluetooth", points: 5 }
        ]
    },
    {
        question: "Tech gifts students want...",
        answers: [
            { text: "Mechanical Keyboard", points: 40 },
            { text: "Gaming Mouse", points: 35 },
            { text: "Noise-Cancelling Headphones", points: 30 },
            { text: "New Laptop", points: 25 },
            { text: "Smart Watch", points: 20 },
            { text: "SSD", points: 15 },
            { text: "Graphics Card", points: 10 },
            { text: "Tablet", points: 5 }
        ]
    },
    {
        question: "Things that make a website look old...",
        answers: [
            { text: "Bad Colors", points: 40 },
            { text: "Cluttered Text", points: 35 },
            { text: "Pixelated Images", points: 30 },
            { text: "Blue Hyperlinks", points: 25 },
            { text: "No Mobile View", points: 20 },
            { text: "Slow Loading", points: 15 },
            { text: "Pop-up Ads", points: 10 },
            { text: "Comic Sans Font", points: 5 }
        ]
    },
    {
        question: "What to do during a boring lecture...",
        answers: [
            { text: "Scroll Instagram", points: 40 },
            { text: "Play Mini Games", points: 35 },
            { text: "Sleep", points: 30 },
            { text: "Chat with Friends", points: 25 },
            { text: "Doodle / Draw", points: 20 },
            { text: "Listen to Music", points: 15 },
            { text: "Think about Food", points: 10 },
            { text: "Check the Clock", points: 5 }
        ]
    },
    {
        question: "Common programming mistakes...",
        answers: [
            { text: "Missing Semicolon", points: 40 },
            { text: "Spelling Errors", points: 35 },
            { text: "Infinite Loop", points: 30 },
            { text: "Wrong Logic", points: 25 },
            { text: "Copying Bad Code", points: 20 },
            { text: "Not Saving", points: 15 },
            { text: "No Comments", points: 10 },
            { text: "Variable mismatch", points: 5 }
        ]
    },
    {
        question: "Why we love dark mode...",
        answers: [
            { text: "Easier on eyes", points: 40 },
            { text: "Saves Battery", points: 35 },
            { text: "Looks Cool", points: 30 },
            { text: "Better Contrast", points: 25 },
            { text: "Pro Vibes", points: 20 },
            { text: "Helps at night", points: 15 },
            { text: "Hides dust", points: 10 },
            { text: "Personal preference", points: 5 }
        ]
    },
    {
        question: "What students do after college...",
        answers: [
            { text: "Get a Job", points: 40 },
            { text: "M.Tech / Higher Studies", points: 35 },
            { text: "Startup", points: 30 },
            { text: "MBA", points: 25 },
            { text: "Gap Year", points: 20 },
            { text: "UPSC / Govt Jobs", points: 15 },
            { text: "Freelancing", points: 10 },
            { text: "Travel", points: 5 }
        ]
    },
    {
        question: "Common screen resolutions...",
        answers: [
            { text: "1080p (Full HD)", points: 40 },
            { text: "720p (HD)", points: 35 },
            { text: "4K", points: 30 },
            { text: "2K", points: 25 },
            { text: "1440p", points: 20 },
            { text: "480p", points: 15 },
            { text: "8K", points: 10 },
            { text: "360p", points: 5 }
        ]
    },
    {
        question: "Things to do in a hostel room...",
        answers: [
            { text: "Sleep", points: 40 },
            { text: "Play Games", points: 35 },
            { text: "Study", points: 30 },
            { text: "Watch Movies", points: 25 },
            { text: "Talk to Friends", points: 20 },
            { text: "Order Food", points: 15 },
            { text: "Clean (Rarely)", points: 10 },
            { text: "Listen to Music", points: 5 }
        ]
    }
];