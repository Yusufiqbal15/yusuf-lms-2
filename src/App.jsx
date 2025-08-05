import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import AdminPanel from "./pages/AdminPanel";
import AssignmentList from "./pages/Assignments/AssignmentList";
import CreateAssignment from "./pages/Assignments/CreateAssignment";
import ReviewAssignment from "./pages/Assignments/ReviewAssignment";
import SubmitAssignment from "./pages/Assignments/SubmitAssignment";
import BrowseCourse from "./pages/BrowseCourse";
import CertificateEditor from "./pages/CertificateEditor";
import CertificatePage from "./pages/CertificatePage";
import CourseCategory from "./pages/CourseCategory";
import CreateCourse from "./pages/CreateCourse";
import InstructorDAshboard from "./pages/InstructorDAshboard";
import LiveClasses from "./pages/LiveClasses";
import LiveClassRoom from "./pages/LiveClassRoom";
import MyCourses from "./pages/MyCourses";
import MyLiveClasses from "./pages/MyLiveClasses";
import CreateQuiz from "./pages/Quiz/CreateQuiz";
import QuizList from "./pages/Quiz/QuizList";
import QuizResult from "./pages/Quiz/QuizResult";
import TakeQuiz from "./pages/Quiz/TakeQuiz";
import Schedule from "./pages/Schedule";
import StudentDashboard from "./pages/StudentDashboard";
import Footer from "./components/Footer";
import Lesson from "./pages/Lesson";
import AddInstructor from "./components/AddInstructor";
import CreateSchedule from "./pages/CreateSchedule";
import Login from "./pages/Login";

const App = () => {
  return (
    <>
      {/* <Navbar /> */}

      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Submit-Assign" element={<SubmitAssignment/>}/>
        <Route path="/take" element={<TakeQuiz/>} />
        <Route path="/list" element={<QuizList/>} />
        <Route path="/result" element={<QuizResult/>} />
        <Route path="/create" element={<CreateQuiz/>} />
        <Route path="/live" element={<MyLiveClasses/>} />
        <Route path="/recording" element={<LiveClasses/>} />
        <Route path="/mycourse" element={<MyCourses/>} />
        <Route path="/my-courses" element={<MyCourses/>} />
        <Route path="/createcourse" element={<CreateCourse/>} />
        <Route path="/grades" element={<ReviewAssignment/>} />
        <Route path="/assignment-list" element={<AssignmentList/>} />
        <Route path="/create-assignment" element={<CreateAssignment/>} />
        <Route path="/schedule" element={<Schedule/>} />
        <Route path="/browse" element={<BrowseCourse/>} />
        <Route path="/category" element={<CourseCategory/>} />
        <Route path="/my-certificate" element={<CertificatePage/>} />
        <Route path="/certificate" element={<CertificateEditor/>} />
        <Route path="/students" element={<StudentDashboard/>} />
        <Route path="/instructor" element={<InstructorDAshboard/>} />
        <Route path="/admin" element={<AdminPanel/>} />
        <Route path="/live-class" element={<LiveClassRoom/>} />
        <Route path="/lesson/:id" element={<Lesson/>} />
        <Route path="/add-instructor" element={<AddInstructor/>} />
        <Route path="/create-class" element={<CreateSchedule/>} />


      </Routes>
      <Footer/>
      </BrowserRouter>
      
      </>
  );
};

export default App;