// Write your code here
import {Chrono} from 'react-chrono'
import ProjectTimelineCard from '../ProjectTimelineCard'
import CourseTimelineCard from '../CourseTimelineCard'
import './index.css'

const TimelineView = props => {
  const {timelineItemsList} = props
  console.log(timelineItemsList)
  const items = []
  {
    timelineItemsList.map(each => items.push({title: each.title}))
  }

  return (
    <div className="bg-container">
      <h1 className="heading">MY JOURNEY OF CCBP 4.0</h1>

      <div className="chrono-container">
        <Chrono mode="VERTICAL_ALTERNATING" items={items}>
          {timelineItemsList.map(each => {
            if (each.categoryId === 'PROJECT') {
              return (
                <div>
                  <ProjectTimelineCard project={each} key={each.id} />
                </div>
              )
            } else {
              return (
                <div>
                  <CourseTimelineCard course={each} key={each.id} />
                </div>
              )
            }
          })}
        </Chrono>
      </div>
    </div>
  )
}

export default TimelineView
