import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { User } from "./models/user.model.js";
import { Company } from "./models/company.model.js";
import { Job } from "./models/job.model.js";
import { Application } from "./models/application.model.js";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding...");
  } catch (error) {
    console.log("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Company.deleteMany({});
    await Job.deleteMany({});
    await Application.deleteMany({});

    console.log("Cleared existing data...");

    // Create sample users
    const hashedPassword = await bcrypt.hash("password123", 10);

    // Sample Students
    const students = await User.insertMany([
      {
        fullname: "Rahul Sharma",
        email: "rahul.sharma@gmail.com",
        phoneNumber: "9876543210",
        password: hashedPassword,
        pancard: "ABCDE1234F",
        adharcard: "123456789012",
        role: "Student",
        profile: {
          bio: "Full Stack Developer with 2 years experience in MERN stack",
          skills: ["JavaScript", "React", "Node.js", "MongoDB", "Express"],
          profilePhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
        }
      },
      {
        fullname: "Priya Patel",
        email: "priya.patel@gmail.com",
        phoneNumber: "9876543211",
        password: hashedPassword,
        pancard: "BCDEF2345G",
        adharcard: "123456789013",
        role: "Student",
        profile: {
          bio: "UI/UX Designer passionate about creating user-friendly designs",
          skills: ["Figma", "Adobe XD", "Photoshop", "UI Design", "UX Research"],
          profilePhoto: "https://images.unsplash.com/photo-1494790108755-2616b332814c?w=150&h=150&fit=crop&crop=face"
        }
      },
      {
        fullname: "Amit Kumar",
        email: "amit.kumar@gmail.com",
        phoneNumber: "9876543212",
        password: hashedPassword,
        pancard: "CDEFG3456H",
        adharcard: "123456789014",
        role: "Student",
        profile: {
          bio: "Data Scientist with expertise in Machine Learning and Python",
          skills: ["Python", "Machine Learning", "Data Analysis", "TensorFlow", "SQL"],
          profilePhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
        }
      },
      {
        fullname: "Sneha Reddy",
        email: "sneha.reddy@gmail.com",
        phoneNumber: "9876543213",
        password: hashedPassword,
        pancard: "DEFGH4567I",
        adharcard: "123456789015",
        role: "Student",
        profile: {
          bio: "Android Developer with 3 years experience in mobile app development",
          skills: ["Java", "Kotlin", "Android Studio", "Firebase", "REST APIs"],
          profilePhoto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
        }
      },
      {
        fullname: "Arjun Singh",
        email: "arjun.singh@gmail.com",
        phoneNumber: "9876543214",
        password: hashedPassword,
        pancard: "EFGHI5678J",
        adharcard: "123456789016",
        role: "Student",
        profile: {
          bio: "DevOps Engineer specializing in AWS and Docker containerization",
          skills: ["AWS", "Docker", "Kubernetes", "Jenkins", "Linux"],
          profilePhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
        }
      },
      {
        fullname: "Kavya Nair",
        email: "kavya.nair@gmail.com",
        phoneNumber: "9876543215",
        password: hashedPassword,
        pancard: "FGHIJ6789K",
        adharcard: "123456789017",
        role: "Student",
        profile: {
          bio: "Frontend Developer with expertise in React and Vue.js",
          skills: ["React", "Vue.js", "TypeScript", "CSS3", "HTML5"],
          profilePhoto: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face"
        }
      },
      {
        fullname: "Rohit Mehra",
        email: "rohit.mehra@gmail.com",
        phoneNumber: "9876543216",
        password: hashedPassword,
        pancard: "GHIJK7890L",
        adharcard: "123456789018",
        role: "Student",
        profile: {
          bio: "Cybersecurity Specialist with focus on network security",
          skills: ["Ethical Hacking", "Network Security", "Penetration Testing", "Cybersecurity"],
          profilePhoto: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150&h=150&fit=crop&crop=face"
        }
      },
      {
        fullname: "Meera Joshi",
        email: "meera.joshi@gmail.com",
        phoneNumber: "9876543217",
        password: hashedPassword,
        pancard: "HIJKL8901M",
        adharcard: "123456789019",
        role: "Student",
        profile: {
          bio: "Software Tester with expertise in automation testing",
          skills: ["Selenium", "TestNG", "Java", "API Testing", "Manual Testing"],
          profilePhoto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
        }
      }
    ]);

    // Sample Recruiters
    const recruiters = await User.insertMany([
      {
        fullname: "Sunita Verma",
        email: "sunita.verma@techcorp.com",
        phoneNumber: "9876543220",
        password: hashedPassword,
        pancard: "IJKLM9012N",
        adharcard: "123456789020",
        role: "Recruiter",
        profile: {
          bio: "Senior HR Manager at TechCorp India",
          skills: ["Talent Acquisition", "HR Management", "Team Building"],
          profilePhoto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
        }
      },
      {
        fullname: "Rajesh Gupta",
        email: "rajesh.gupta@innovatesoft.com",
        phoneNumber: "9876543221",
        password: hashedPassword,
        pancard: "JKLMN0123O",
        adharcard: "123456789021",
        role: "Recruiter",
        profile: {
          bio: "Technical Recruiter at InnovateSoft Solutions",
          skills: ["Technical Recruitment", "Candidate Assessment", "Interview Process"],
          profilePhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
        }
      },
      {
        fullname: "Ananya Krishnan",
        email: "ananya.krishnan@digitaldynamics.com",
        phoneNumber: "9876543222",
        password: hashedPassword,
        pancard: "KLMNO1234P",
        adharcard: "123456789022",
        role: "Recruiter",
        profile: {
          bio: "Lead Recruiter at Digital Dynamics with 8 years experience",
          skills: ["Talent Management", "Leadership Hiring", "Strategic Recruiting"],
          profilePhoto: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face"
        }
      },
      {
        fullname: "Vikram Shah",
        email: "vikram.shah@cloudtech.com",
        phoneNumber: "9876543223",
        password: hashedPassword,
        pancard: "LMNOP2345Q",
        adharcard: "123456789023",
        role: "Recruiter",
        profile: {
          bio: "Senior Technical Recruiter specializing in cloud technologies",
          skills: ["Cloud Recruiting", "Technical Assessment", "DevOps Hiring"],
          profilePhoto: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face"
        }
      }
    ]);

    console.log("Created sample users...");

    // Create sample companies
    const companies = await Company.insertMany([
      {
        name: "TechCorp India",
        description: "Leading technology company specializing in software development and digital transformation solutions",
        website: "https://techcorp.in",
        location: "Bangalore, Karnataka",
        logo: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=200&h=200&fit=crop",
        userId: recruiters[0]._id
      },
      {
        name: "InnovateSoft Solutions",
        description: "Innovative software solutions company focusing on AI and machine learning applications",
        website: "https://innovatesoft.com",
        location: "Pune, Maharashtra",
        logo: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=200&h=200&fit=crop",
        userId: recruiters[1]._id
      },
      {
        name: "Digital Dynamics",
        description: "Full-service digital agency providing web development, mobile apps, and digital marketing",
        website: "https://digitaldynamics.co.in",
        location: "Gurgaon, Haryana",
        logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=200&fit=crop",
        userId: recruiters[2]._id
      },
      {
        name: "CloudTech Innovations",
        description: "Cloud computing and infrastructure solutions for modern businesses",
        website: "https://cloudtech.in",
        location: "Hyderabad, Telangana",
        logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop",
        userId: recruiters[3]._id
      },
      {
        name: "DataMind Analytics",
        description: "Advanced data analytics and business intelligence solutions provider",
        website: "https://datamind.co.in",
        location: "Chennai, Tamil Nadu",
        logo: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=200&fit=crop",
        userId: recruiters[0]._id
      },
      {
        name: "MobileFirst Technologies",
        description: "Mobile app development company specializing in iOS and Android applications",
        website: "https://mobilefirst.in",
        location: "Mumbai, Maharashtra",
        logo: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=200&h=200&fit=crop",
        userId: recruiters[1]._id
      },
      {
        name: "SecureNet Solutions",
        description: "Cybersecurity firm providing comprehensive security solutions for enterprises",
        website: "https://securenet.co.in",
        location: "Delhi, NCR",
        logo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=200&h=200&fit=crop",
        userId: recruiters[2]._id
      }
    ]);

    console.log("Created sample companies...");

    // Update recruiters with company associations
    await User.findByIdAndUpdate(recruiters[0]._id, { 
      "profile.company": companies[0]._id 
    });
    await User.findByIdAndUpdate(recruiters[1]._id, { 
      "profile.company": companies[1]._id 
    });
    await User.findByIdAndUpdate(recruiters[2]._id, { 
      "profile.company": companies[2]._id 
    });
    await User.findByIdAndUpdate(recruiters[3]._id, { 
      "profile.company": companies[3]._id 
    });

    // Create sample jobs
    const jobs = await Job.insertMany([
      {
        title: "Full Stack Developer",
        description: "We are looking for a skilled Full Stack Developer to join our dynamic team. You will be responsible for developing both front-end and back-end applications using modern technologies.",
        requirements: [
          "3+ years experience in JavaScript",
          "Proficiency in React.js and Node.js",
          "Experience with MongoDB or similar NoSQL databases",
          "Knowledge of RESTful APIs",
          "Familiarity with Git version control"
        ],
        salary: "8-12 LPA",
        experienceLevel: 3,
        location: "Bangalore, Karnataka",
        jobType: "Full-time",
        position: 2,
        company: companies[0]._id,
        created_by: recruiters[0]._id,
        applications: []
      },
      {
        title: "Frontend Developer",
        description: "Join our frontend team to create amazing user experiences. We're looking for someone passionate about modern web technologies and user interface design.",
        requirements: [
          "2+ years experience in React.js",
          "Strong knowledge of HTML5, CSS3, JavaScript",
          "Experience with responsive design",
          "Familiarity with modern build tools",
          "Understanding of UI/UX principles"
        ],
        salary: "6-10 LPA",
        experienceLevel: 2,
        location: "Pune, Maharashtra",
        jobType: "Full-time",
        position: 3,
        company: companies[1]._id,
        created_by: recruiters[1]._id,
        applications: []
      },
      {
        title: "Backend Developer",
        description: "We need a Backend Developer to build and maintain server-side applications. You'll work with databases, APIs, and ensure system scalability.",
        requirements: [
          "2+ years experience in Python or Node.js",
          "Strong knowledge of database design",
          "Experience with API development",
          "Understanding of cloud platforms (AWS/Azure)",
          "Knowledge of microservices architecture"
        ],
        salary: "7-11 LPA",
        experienceLevel: 2,
        location: "Gurgaon, Haryana",
        jobType: "Full-time",
        position: 2,
        company: companies[2]._id,
        created_by: recruiters[0]._id,
        applications: []
      },
      {
        title: "DevOps Engineer",
        description: "Looking for a DevOps Engineer to streamline our development and deployment processes. You'll work with CI/CD pipelines and cloud infrastructure.",
        requirements: [
          "3+ years experience in DevOps",
          "Strong knowledge of Docker and Kubernetes",
          "Experience with AWS/Azure cloud platforms",
          "Proficiency in scripting languages",
          "Knowledge of monitoring and logging tools"
        ],
        salary: "10-15 LPA",
        experienceLevel: 3,
        location: "Hyderabad, Telangana",
        jobType: "Full-time",
        position: 1,
        company: companies[3]._id,
        created_by: recruiters[1]._id,
        applications: []
      },
      {
        title: "React.js Developer (Intern)",
        description: "Great opportunity for freshers to start their career in web development. You'll work on real projects and learn from experienced developers.",
        requirements: [
          "Basic knowledge of React.js",
          "Understanding of JavaScript fundamentals",
          "Familiarity with HTML and CSS",
          "Eagerness to learn and grow",
          "Good communication skills"
        ],
        salary: "2-3 LPA",
        experienceLevel: 0,
        location: "Bangalore, Karnataka",
        jobType: "Internship",
        position: 5,
        company: companies[0]._id,
        created_by: recruiters[0]._id,
        applications: []
      },
      {
        title: "UI/UX Designer",
        description: "Creative UI/UX Designer needed to design intuitive and beautiful user interfaces for web and mobile applications.",
        requirements: [
          "2+ years experience in UI/UX design",
          "Proficiency in Figma, Adobe XD",
          "Strong portfolio showcasing design skills",
          "Understanding of user-centered design",
          "Knowledge of design systems"
        ],
        salary: "5-8 LPA",
        experienceLevel: 2,
        location: "Pune, Maharashtra",
        jobType: "Full-time",
        position: 2,
        company: companies[1]._id,
        created_by: recruiters[1]._id,
        applications: []
      }
    ]);

    console.log("Created sample jobs...");

    // Create sample applications
    const applications = await Application.insertMany([
      {
        job: jobs[0]._id,
        applicant: students[0]._id,
        status: "pending"
      },
      {
        job: jobs[1]._id,
        applicant: students[1]._id,
        status: "accepted"
      },
      {
        job: jobs[2]._id,
        applicant: students[2]._id,
        status: "pending"
      },
      {
        job: jobs[0]._id,
        applicant: students[1]._id,
        status: "rejected"
      },
      {
        job: jobs[4]._id,
        applicant: students[0]._id,
        status: "pending"
      }
    ]);

    // Update jobs with application references
    await Job.findByIdAndUpdate(jobs[0]._id, {
      $push: { applications: { $each: [applications[0]._id, applications[3]._id] } }
    });
    await Job.findByIdAndUpdate(jobs[1]._id, {
      $push: { applications: applications[1]._id }
    });
    await Job.findByIdAndUpdate(jobs[2]._id, {
      $push: { applications: applications[2]._id }
    });
    await Job.findByIdAndUpdate(jobs[4]._id, {
      $push: { applications: applications[4]._id }
    });

    console.log("Created sample applications...");

    console.log("\n🎉 Database seeded successfully!");
    console.log("\n📊 Sample Data Created:");
    console.log(`✅ Users: ${students.length + recruiters.length}`);
    console.log(`✅ Companies: ${companies.length}`);
    console.log(`✅ Jobs: ${jobs.length}`);
    console.log(`✅ Applications: ${applications.length}`);
    
    console.log("\n🔐 Login Credentials (password: password123):");
    console.log("📧 Students:");
    students.forEach(student => {
      console.log(`   ${student.email} (${student.role})`);
    });
    console.log("📧 Recruiters:");
    recruiters.forEach(recruiter => {
      console.log(`   ${recruiter.email} (${recruiter.role})`);
    });

  } catch (error) {
    console.log("Error seeding data:", error);
  } finally {
    mongoose.connection.close();
    console.log("\n💾 Database connection closed.");
  }
};

const runSeed = async () => {
  await connectDB();
  await seedData();
};

runSeed();
