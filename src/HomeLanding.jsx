import { Link } from "react-router"

function HomeLanding() {
  return (
    <div>

      <div className="welcomeBanner">
        <Link to="all-tasks-view" className="btn btn-primary">View All Tasks</Link>
     </div>

    </div>
  )
}

export default HomeLanding;