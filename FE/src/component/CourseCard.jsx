function CourseCard({ course }) {

    return (
        <div className="course-card">

            <img
                src={course.thumbnail}
                alt={course.name}
            />

            <h3>{course.name}</h3>

            <p>{course.description}</p>

            <h4>{course.price} VNĐ</h4>

        </div>
    );
}

export default CourseCard;