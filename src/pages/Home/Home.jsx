import Navbar from "../../components/navbar/Navbar"
import Homepage from "../../components/Homepage/homepage"
import Card from "../../components/Cards/Card"
import ColumnsSection from "../../components/ColumnsSection/Columns"
import SupportSection from "../../components/SupportSection/SupportSection"
import OsSetupSection from "../../components/OsSetupSection/Os"
import CustomerOpinions from "../../components/CustomerOpinions/CustomerOpinions"

import "./home.css"


 const Home = () => {

return(

<div>
<Navbar />
<Homepage/>
<Card/>
<ColumnsSection/>
<SupportSection/>
<OsSetupSection/>
<CustomerOpinions/>

</div>
)
}

export default Home