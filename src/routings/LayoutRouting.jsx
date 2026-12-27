
import { Route, Routes } from "react-router";

import TaskList from "../pages/TaskList";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ProtectedRoute from "../auth/ProtectedRoute";

function LayoutRouting() {
  return (
    <div>
        <Routes>
              <Route path="/all-tasks-view"
                  element={
                    <ProtectedRoute >
                        <TaskList />
                    </ProtectedRoute>
                  }
                />
            <Route path="/login" element={ <Login/> } />
            <Route path="/register" element={<Register /> } />
        </Routes>
    </div>
  )
}

export default LayoutRouting;
