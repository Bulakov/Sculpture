import { Outlet, Link } from "react-router-dom";

const Layout = () => {
    return (
        <>
            <nav>
                    <button>
                        <Link to="/">Home</Link>
                    </button>
                    <button>
                        <Link to="/Add">Add</Link>
                    </button>
                    <button>
                        <Link to="/Remove">Remove</Link>
                    </button>
                    <button>
                        <Link to="/Update">Update</Link>
                    </button>
                    <button>
                        <Link to="/Filter">Filter</Link>
                    </button>
            </nav>

            <main className="app">
                <Outlet />
            </main>
        </>
    )
};

export default Layout;
