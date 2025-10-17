import { useEffect, useState } from "react";
import axiosInstance from "../../service";
import { useContext } from "react";
import List from "./List";
import { AuthContext } from "../../Context/AuthContext";

const CoursesPage = () => {

    const[courses, setCourses] = useState([]);
    const [activeCourseId, setActiveCourseId] = useState(null);
    const { user, token, userProgress, setUserProgress } = useContext(AuthContext);

    const getCourses = async () => {
        try {
            const res = await axiosInstance.get("/course/getAllCourses");
            setCourses(res.data.courses);
        }catch(error) {
            console.error("Error fetching courese", error);
        }
    }

   const getUserProgress = async () => {
    try {
      const res = await axiosInstance.get("/user-progress/getProgress", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data?.progress) {
        setUserProgress(res.data.progress); // cập nhật vào context
        setActiveCourseId(res.data.progress.activeCourseId); // hiển thị khóa học đang học
      }
    } catch (error) {
      console.error("Error fetching user progress:", error);
    }
  };

  const handleCourseSelect = async (courseId) => {
    try {
      setActiveCourseId(courseId);

      // Gửi API update user progress
      await axiosInstance.post(
        "/user-progress/setActiveCourse",
        { activeCourseId: courseId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Cập nhật trong context luôn
      setUserProgress((prev) => ({
        ...prev,
        activeCourseId: courseId,
      }));
    } catch (error) {
      console.error("Error updating active course:", error);
    }
  };

    useEffect(() => {
        getCourses();
        getUserProgress();
    }, []);

    return (
        <>
            <div className="h-full max-w-[912px] px-3 mx-auto">
                <h1 className="text-2xl font-bold text-neutral-700">Language Courses</h1>

                {
                    courses.length === 0 ? (
                        <p className="text-gray-50">Loading coures....</p>
                    ) : (
                        // <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                        //     {courses.map((course) => (
                        //     <div
                        //             key={course._id}
                        //             className="flex flex-col items-center justify-center p-4 border rounded-2xl shadow hover:shadow-lg transition"
                        //         >
                        //         <img
                        //             src={course.imageSrc}
                        //             alt={course.title}
                        //             className="w-16 h-16 mb-3"
                        //         />
                        //         <p className="font-semibold text-gray-700">{course.title}</p>
                        //     </div>
                        //     ))}
                        // </div>
                        <List courses={courses} 
                              activeCourseId={activeCourseId}
                            //   onCardClick={(id) => setActiveCourseId(id)}
                        />
                    )
                }
            </div>
        </>
    )
}

export default CoursesPage;