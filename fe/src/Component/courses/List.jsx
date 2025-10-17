import Card from "./Card"
const List = ({courses, activeCourseId}) => {
    return (
        <>
        <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {
                courses.map((course) => (
                 <Card
                key={course._id}
                id={course._id}
                title={course.title}
                imageSrc={course.imageSrc}
                onClick={onCardClick}   
                disabled={false}
                active={course._id === activeCourseId}
                />
                ))
            }
        </div>
        </>
    )
} 

export default List;