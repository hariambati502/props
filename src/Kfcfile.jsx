import Navigation from "./kfcfiles/Navigation"
import Header from "./kfcfiles/Header";
import Main1 from "./kfcfiles/Main1";
import Cards from "./kfcfiles/Cards";
import Footer from "./kfcfiles/Footer";
import {offersData,footerData} from "./CardInfoData";
let Kfcfile=()=>
{
    return <>
    <Navigation></Navigation>
    <Header></Header>
    <Main1></Main1>
    {/* <Cards></Cards> */}
    <div id="card_1">{offersData.map(cardinfo=>{
        return <Cards  image={cardinfo. image} title={cardinfo.title}  minOrder={cardinfo. minOrder}></Cards>
    })}</div>
    <Footer></Footer>
    </>
}
export default Kfcfile;