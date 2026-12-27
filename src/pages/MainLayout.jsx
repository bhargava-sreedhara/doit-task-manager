
import '../HomeLanding.css';

import Navbar from '../Navbar';
import FooterComponent from '../FooterComponent';
import RoutingHomeComponent from '../routings/RoutingHomeComponent';
import LayoutRouting from '../routings/LayoutRouting';

function MainLayout() {
  return (
    <div>
            <div className="hero">

                <Navbar />

                <div className="mainContentPlaceholder">
                    <RoutingHomeComponent />
                    <LayoutRouting />
                </div>

                <FooterComponent />

            </div>
        
    </div>
  )
}

export default MainLayout