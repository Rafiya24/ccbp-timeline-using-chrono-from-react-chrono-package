// Write your code here
import {AiFillCalendar} from 'react-icons/ai'
import './index.css'

const ProjectTimelineCard = props => {
  const {project} = props
  console.log(project)
  const {description, duration, imageUrl, projectTitle, projectUrl, title} =
    project
  return (
    <div className="project-container">
      <img src={imageUrl} className="project-img" alt="project" />
      <div className="icon-container">
        <h1 className="project-title">{projectTitle}</h1>
        <div className="sub-icon-container">
          <AiFillCalendar />
          <p className="duration">{duration}</p>
        </div>
      </div>

      <p>{description}</p>
      <a href={projectUrl}>Visit</a>
    </div>
  )
}

export default ProjectTimelineCard
