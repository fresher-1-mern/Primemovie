import "../style/Nav.css";

const Nav = () => {
    return (
        <div className="Navigation-Container">
            {/* Hello This is Nav Bar in which i will have my navigations bar which will take the user to that page */}
            {/* for the Navigation i will use lists */}
            <ul className="Navigation-flexbox">
                <li className="logo">prime video</li>
                <li>Home</li>
                <li>Movies</li>
                <li>TV Shows</li>
                <li>Live TV</li>
                <div></div>
                <li><img src="" alt="" /> Subscription</li>
                <li><img src="" alt="" /> Store</li>
            </ul>

            <div>
                <button><img src="" alt="" />1</button>
                <div className="Menu">
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                </div>
                <button><img src="" alt="" />2</button>
                <button><img src="" alt="" />3</button>
                <button className="btn-Join-prime"><span>Join Prime</span></button>
            </div>
        </div>
    )
}

export default Nav;