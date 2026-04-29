import "../style/ListOfInformation.css"
import { data } from "../data/listData.js"
const ListOfInformation = () => {
    return (
        <div className="Content-Container">
            <ul className="list-information">
                {data.map(element => (<li key={element.itemId} className="liwithpanddiv"><p>{element.itemQuestion}</p>
                    <div className="isActive">{element.itemContent}</div></li>))}
            </ul>
        </div >
    )
}

export default ListOfInformation;