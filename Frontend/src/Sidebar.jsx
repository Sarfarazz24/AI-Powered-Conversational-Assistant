import "./Sidebar.css";


function Sidebar(){
    return(
        <section className="sidebar">
            {/* new Chat */}
            <button>
                <img src="src/assets/blacklogo.png" className="logo"/>
                <span><i> <i className="fa-solid fa-pen-to-square"></i></i></span>
            </button>
            {/* history */}
            <ul className="history">
                <li>Thread1</li>
                <li>Thread2</li>
                <li>Thread3</li>
            </ul>
            {/* sign */}
            <div className="sign">
                <p>By Saffu &hearts;</p>
            </div>
        </section>
    )
}

export default Sidebar;