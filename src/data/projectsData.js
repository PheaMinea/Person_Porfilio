
import web1 from "../image/Web1.png";
import web2 from "../image/Web2.png";
import web3 from "../image/Web3.png";
import web4 from "../image/Web4.png";
import web5 from "../image/Web5.png";
import web6 from "../image/Web6.png";
import web7 from "../image/Web7.png";
import web8 from "../image/Web8.jpg";

export const projectsData = [
  {
    id: 1,
    num: "01",
    category: {
      en: "Frontend Development",
      kh: "ការអភិវឌ្ឍផ្នែក Frontend"
    },
    title: {
      en: "Online Electronics Phone Store",
      kh: "វេបសាយលក់ទូរស័ព្ទ និងគ្រឿងអេឡិចត្រូនិច"
    },
    description: {
      en: "Developed an e-commerce platform for selling electronic phones online, featuring a user-friendly interface, product catalog, shopping cart, product filtering, and a responsive design.",
      kh: "អភិវឌ្ឍវេបសាយលក់ទូរស័ព្ទ និងគ្រឿងអេឡិចត្រូនិចតាមអ៊ីនធឺណិត ដែលមានចំណុចប្រទាក់ងាយស្រួលប្រើ បញ្ជីផលិតផល កន្ត្រកទំនិញ មុខងារត្រងផលិតផល និងការរចនាដែលអាចប្រើបានលើឧបករណ៍ផ្សេងៗ។"
    },
    techStack: ["React", "Tailwind CSS"],
    image: web1,
    fallbackImage: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80",
    liveLink: "https://ecommerce-phone-seven.vercel.app/",
    githubLink: "#"
  },
  {
    id: 2,
    num: "02",
    category: {
      en: "Frontend Development",
      kh: "ការអភិវឌ្ឍផ្នែក Frontend"
    },
    title: {
      en: "Food Delivery Website",
      kh: "វេបសាយបញ្ជាទិញ និងដឹកជញ្ជូនម្ហូបអាហារ"
    },
    description: {
      en: "Developed a responsive food delivery website that allows users to browse restaurant menus, explore food categories, add meals to their cart, and place online orders through a modern user interface.",
      kh: "អភិវឌ្ឍវេបសាយបញ្ជាទិញ និងដឹកជញ្ជូនម្ហូបអាហារ ដែលអនុញ្ញាតឱ្យអ្នកប្រើប្រាស់ស្វែងរកភោជនីយដ្ឋាន មើលមុខម្ហូប ជ្រើសរើសប្រភេទអាហារ បន្ថែមម្ហូបក្នុងកន្ត្រក និងធ្វើការបញ្ជាទិញតាមអ៊ីនធឺណិត។"
    },
    techStack: ["React", "Tailwind CSS"],
    image: web2,
    fallbackImage: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80",
    liveLink: "https://ecommerce-foods-v3h6.vercel.app/",
    githubLink: "#"
  },
  {
    id: 3,
    num: "03",
    category: {
      en: "Frontend Development",
      kh: "ការអភិវឌ្ឍផ្នែក Frontend"
    },
    title: {
      en: "Clothing E-commerce Website",
      kh: "វេបសាយលក់សម្លៀកបំពាក់"
    },
    description: {
      en: "Developed a modern clothing e-commerce website that allows users to browse and purchase fashion products for men, women, and kids. Features include responsive design, product categories, filtering, shopping cart, wishlist, and product details.",
      kh: "អភិវឌ្ឍវេបសាយលក់សម្លៀកបំពាក់ទំនើប ដែលអនុញ្ញាតឱ្យអ្នកប្រើប្រាស់ស្វែងរក និងទិញសម្លៀកបំពាក់សម្រាប់បុរស ស្ត្រី និងកុមារ។ មានមុខងារបែងចែកប្រភេទផលិតផល ត្រងផលិតផល កន្ត្រកទំនិញ បញ្ជីផលិតផលដែលចូលចិត្ត និងព័ត៌មានលម្អិតអំពីផលិតផល។"
    },
    techStack: ["React", "Tailwind CSS"],
    image: web3,
    fallbackImage: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
    liveLink: "https://ecommere-cloth-cpy3.vercel.app/",
    githubLink: "#"
  },
  {
    id: 4,
    num: "04",
    category: {
      en: "Backend Development",
      kh: "ការអភិវឌ្ឍប្រព័ន្ធ Backend"
    },
    title: {
      en: "Digital Library Management System",
      kh: "ប្រព័ន្ធគ្រប់គ្រងបណ្ណាល័យឌីជីថល"
    },
    description: {
      en: "Developed a digital library management system for managing books, categories, users, and borrowing activities. Includes role-based access control, book search, borrowing management, and an administrative dashboard.",
      kh: "អភិវឌ្ឍប្រព័ន្ធគ្រប់គ្រងបណ្ណាល័យឌីជីថល សម្រាប់គ្រប់គ្រងសៀវភៅ ប្រភេទសៀវភៅ អ្នកប្រើប្រាស់ និងប្រតិបត្តិការខ្ចីសៀវភៅ។ មានមុខងារស្វែងរកសៀវភៅ គ្រប់គ្រងការខ្ចីសៀវភៅ កំណត់សិទ្ធិអ្នកប្រើប្រាស់ និងផ្ទាំងគ្រប់គ្រង Admin។"
    },
    techStack: ["C#", "ASP.NET Core", "Entity Framework Core", "MySQL"],
    image: web4,
    fallbackImage: web4,
    liveLink: "#",
    githubLink: "https://github.com/PheaMinea/LibraryManagementSyste.git"
  },
  {
    id: 5,
    num: "05",
    category: {
      en: "Backend Development",
      kh: "ការអភិវឌ្ឍប្រព័ន្ធ Backend"
    },
    title: {
      en: "Clothing E-commerce Website",
      kh: "វេបសាយពាណិជ្ជកម្មអនឡាញលក់សម្លៀកបំពាក់"
    },
    description: {
      en: "Designed and developed a clothing e-commerce website where customers can browse fashion products, explore categories, filter items, add products to their cart, and manage wishlists through a responsive and user-friendly interface.",
      kh: "រចនា និងអភិវឌ្ឍវេបសាយលក់សម្លៀកបំពាក់ ដែលអនុញ្ញាតឲ្យអតិថិជនស្វែងរកផលិតផល មើលប្រភេទសម្លៀកបំពាក់ ត្រងផលិតផល បន្ថែមទំនិញទៅកន្ត្រក និងរក្សាទុកផលិតផលដែលចូលចិត្ត តាមរយៈចំណុចប្រទាក់ងាយស្រួលប្រើ និងឆបគ្នាលើឧបករណ៍ផ្សេងៗ។"
    },
    techStack: ["Python", "FastAPI", "MySQL", "React.js", "Tailwind CSS", "CSS"],
    image: web5,
    fallbackImage: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
    liveLink: "#",
    githubLink: "https://github.com/PheaMinea/Clothing-E-commerce.git"
  },
  {
    id: 6,
    num: "06",
    category: {
      en: "Backend Development",
      kh: "ការអភិវឌ្ឍប្រព័ន្ធ Backend"
    },
    title: {
      en: "Student Attendance Management System",
      kh: "ប្រព័ន្ធគ្រប់គ្រងវត្តមានសិស្ស"
    },
    description: {
      en: "Developed a student attendance management system for recording, tracking, and reporting student attendance. The system supports class and student management, daily attendance records, and clear administrative dashboards.",
      kh: "អភិវឌ្ឍប្រព័ន្ធគ្រប់គ្រងវត្តមានសិស្ស សម្រាប់កត់ត្រា តាមដាន និងរបាយការណ៍វត្តមានសិស្ស។ ប្រព័ន្ធនេះគាំទ្រការគ្រប់គ្រងសិស្ស និងថ្នាក់រៀន កំណត់វត្តមានប្រចាំថ្ងៃ និងផ្ទាំងគ្រប់គ្រងសម្រាប់អ្នកគ្រប់គ្រង។"
    },
    techStack: ["Java", "Spring Boot", "React.js", "MySQL"],
    image: web6,
    fallbackImage: web6,
    liveLink: "#",
    githubLink: "https://github.com/PheaMinea/Student-Attendance-Management-System.git"
  },
  {
    id: 7,
    num: "07",
    category: {
      en: "Backend Development",
      kh: "ការអភិវឌ្ឍប្រព័ន្ធ Backend"
    },
    title: {
      en: "Men's Clothing E-commerce",
      kh: "វេបសាយលក់សម្លៀកបំពាក់បុរស"
    },
    description: {
      en: "Developed a men's clothing e-commerce platform with product browsing, shopping cart, order management, and customer-facing features.",
      kh: "អភិវឌ្ឍវេបសាយលក់សម្លៀកបំពាក់បុរស ដោយមានមុខងារមើលផលិតផល កន្ត្រកទំនិញ ការគ្រប់គ្រងការកម្មង់ និងមុខងារសម្រាប់អតិថិជន។"
    },
    techStack: ["Python", "FastAPI", "React.js", "Tailwind CSS"],
    image: web7,
    fallbackImage: web7,
    liveLink: "#",
    githubLink: "https://github.com/PheaMinea/Men-s-Clothing-E-commerce.git"
  },
  {
    id: 8,
    num: "08",
    category: {
      en: "Backend Development",
      kh: "ការអភិវឌ្ឍប្រព័ន្ធ Backend"
    },
    title: {
      en: "Restaurant & Food Delivery Platform",
      kh: "វេបសាយភោជនីយដ្ឋាន និងសេវាដឹកជញ្ជូនអាហារ"
    },
    description: {
      en: "Developed a Khmer-language restaurant and online food delivery platform featuring menu browsing, dish search, shopping cart, user authentication, and order management.",
      kh: "អភិវឌ្ឍវេបសាយភោជនីយដ្ឋាន និងសេវាដឹកជញ្ជូនអាហារជាភាសាខ្មែរ ដែលមានមុខងារមើលម៉ឺនុយមុខម្ហូប ស្វែងរកអាហារ កន្ត្រកទំនិញ ប្រព័ន្ធគណនីអ្នកប្រើប្រាស់ និងការគ្រប់គ្រងការកម្មង់។"
    },
    techStack: ["Laravel API", "React.js", "Tailwind CSS"],
    image: web8,
    fallbackImage: web8,
    liveLink: "#",
    githubLink: "https://github.com/PheaMinea/Food-Ecommerce-Shop.git"
  }
];
