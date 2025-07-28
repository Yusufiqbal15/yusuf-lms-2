import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import SubmitAssignment from "./pages/Assignments/SubmitAssignment";
import QuizList from "./pages/Quiz/QuizList";
import TakeQuiz from "./pages/Quiz/TakeQuiz";
import QuizResult from "./pages/Quiz/QuizResult";
import CreateQuiz from "./pages/Quiz/CreateQuiz";
import MyLiveClasses from "./pages/MyLiveClasses";
import LiveClasses from "./pages/LiveClasses";
import MyCourses from "./pages/MyCourses";
import CreateCourse from "./pages/CreateCourse";
import ReviewAssignment from "./pages/Assignments/ReviewAssignment";
import AssignmentList from "./pages/Assignments/AssignmentList";
import CreateAssignment from "./pages/Assignments/CreateAssignment";
import Schedule from "./pages/Schedule";
import BrowseCourse from "./pages/BrowseCourse";
import CourseCategory from "./pages/CourseCategory";
import CertificatePage from "./pages/CertificatePage";
import CertificateEditor from "./pages/CertificateEditor";
import StudentDashboard from "./pages/StudentDashboard";
import InstructorDAshboard from "./pages/InstructorDAshboard";
import AdminPanel from "./pages/AdminPanel";
import LiveClassRoom from "./pages/LiveClassRoom";


const App = () => {
  return (
    <>
      {/* <Navbar /> */}

      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<QuizList />} />
        <Route path="/Submit-Assign" element={<SubmitAssignment/>}/>
        <Route path="/take" element={<TakeQuiz/>} />
        <Route path="/list" element={<QuizList/>} />
        <Route path="/result" element={<QuizResult/>} />
        <Route path="/create" element={<CreateQuiz/>} />
        <Route path="/live" element={<MyLiveClasses/>} />
        <Route path="/recording" element={<LiveClasses/>} />
        <Route path="/mycourse" element={<MyCourses/>} />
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
       
       
      </Routes>
      </BrowserRouter>
      
      </>
  );
};

export default App;