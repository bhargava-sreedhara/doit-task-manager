
function Filters({filters,setFilters,searchTerm,setSearchTerm}) {
  return (

    <div className="row mb-3">
        <div className="col-md-6 col-lg-4">
            <select className='form-select'
                value={filters.status}
                onChange={(e)=>setFilters(prev=>({...prev,status:e.target.value}))}>
                <option value="">Filter By Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In-Progress</option>
                <option value="completed">Completed</option>
            </select>
        </div>
        <div className="col-md-6 col-lg-4">
            <select className='form-select'
                value={filters.priority}
                onChange={(e)=>setFilters(prev=>({...prev,priority:e.target.value}))}>
                <option value="">Filter By Priority</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>
        </div>
        <div className="col-md-6 col-lg-4">
            <input
                value={searchTerm || ''}
                onChange={(e)=>setSearchTerm(e.target.value)}
                onBlur={(e)=>setFilters(prev=>({...prev,searchTerm:e.target.value}))}
                className='form-control'
                placeholder='Search Task Titles'
            />
        </div>
    </div>

  )
}

export default Filters;
