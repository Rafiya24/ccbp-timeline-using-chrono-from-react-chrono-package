// Write your code here
import {AiFillClockCircle} from 'react-icons/ai'
import './index.css'

const CourseTimelineCard = props => {
  const {course} = props
  const {courseTitle, description, duration, title, tagsList} = course
  console.log(course)
  return (
    <div>
      <div className="icon-container">
        <h1 className="project-title">{courseTitle}</h1>
        <div className="sub-icon-container">
          <AiFillClockCircle />
          <p className="duration">{duration}</p>
        </div>
      </div>
      <p>{description}</p>
      <div className="list-container">
        {tagsList.map(each => (
          <div className="list-item">
            <p className="para">{each.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CourseTimelineCard
